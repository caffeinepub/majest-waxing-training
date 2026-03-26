import Map "mo:core/Map";
import Set "mo:core/Set";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Array "mo:core/Array";
import Text "mo:core/Text";

import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";



actor {
  // Inject authorization system state and mixin authorization methods
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Professor password for dashboard access (no Internet Identity required)
  let PROFESSOR_USERNAME : Text = "Kareesha17";
  let PROFESSOR_PASSWORD : Text = "Family17@";

  func checkProfessorAuth(username : Text, password : Text) : Bool {
    username == PROFESSOR_USERNAME and password == PROFESSOR_PASSWORD;
  };

  public type UserProfile = {
    name : Text;
  };

  type QuizAttempt = {
    principal : Principal;
    moduleId : Nat;
    score : Nat;
    totalQuestions : Nat;
    timestamp : Int;
    passed : Bool;
    day : Int;
  };

  type QuizScore = {
    moduleId : Nat;
    score : Nat;
    totalQuestions : Nat;
    passed : Bool;
    timestamp : Int;
  };

  type AllScoresResult = {
    student : Principal;
    moduleId : Nat;
    score : Nat;
    totalQuestions : Nat;
    passed : Bool;
    timestamp : Int;
  };

  type QuizAttemptResult = {
    success : Bool;
    message : Text;
    attemptsRemaining : Nat;
  };

  // Liability Waiver Types
  type WaiverRecord = {
    name : Text;
    timestamp : Int;
    principal : Principal;
  };

  func nanosecondsToDays(nanoseconds : Int) : Int {
    nanoseconds / (24 * 60 * 60 * 1_000_000_000);
  };

  // Per-user data structures
  let userProfiles = Map.empty<Principal, UserProfile>();
  let moduleNotes = Map.empty<Principal, Map.Map<Nat, Text>>();
  let completedModules = Map.empty<Principal, Set.Set<Nat>>();
  let quizAttempts = Map.empty<Principal, [QuizAttempt]>();
  let signedWaivers = Map.empty<Principal, WaiverRecord>();
  let paymentApprovals = Map.empty<Principal, Bool>();

  // User profile management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Module notes management
  public shared ({ caller }) func saveModuleNotes(moduleId : Nat, notes : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save module notes");
    };

    let userNotes = switch (moduleNotes.get(caller)) {
      case (null) { Map.empty<Nat, Text>() };
      case (?notes) { notes };
    };
    userNotes.add(moduleId, notes);
    moduleNotes.add(caller, userNotes);
  };

  public query ({ caller }) func getModuleNotes(moduleId : Nat) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view module notes");
    };

    switch (moduleNotes.get(caller)) {
      case (null) { Runtime.trap("No notes found for this module") };
      case (?userNotes) {
        switch (userNotes.get(moduleId)) {
          case (null) { Runtime.trap("No notes found for this module") };
          case (?notes) { notes };
        };
      };
    };
  };

  public query ({ caller }) func getAllNotes() : async [(Nat, Text)] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view notes");
    };

    switch (moduleNotes.get(caller)) {
      case (null) { [] };
      case (?userNotes) { userNotes.toArray() };
    };
  };

  // Module completion management
  public shared ({ caller }) func markModuleComplete(moduleId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can mark modules complete");
    };

    let userCompleted = switch (completedModules.get(caller)) {
      case (null) { Set.empty<Nat>() };
      case (?completed) { completed };
    };
    userCompleted.add(moduleId);
    completedModules.add(caller, userCompleted);
  };

  public query ({ caller }) func isModuleComplete(moduleId : Nat) : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check module completion");
    };

    switch (completedModules.get(caller)) {
      case (null) { false };
      case (?userCompleted) { userCompleted.contains(moduleId) };
    };
  };

  public query ({ caller }) func getCompletedModules() : async [Nat] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view completed modules");
    };

    switch (completedModules.get(caller)) {
      case (null) { [] };
      case (?userCompleted) { userCompleted.toArray() };
    };
  };

  // Quiz functionality
  public shared ({ caller }) func submitQuizAttempt(moduleId : Nat, score : Nat, totalQuestions : Nat) : async QuizAttemptResult {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit quiz attempts");
    };

    let now = Time.now();
    let today = nanosecondsToDays(now);

    let currentAttempts = quizAttempts.get(caller);
    var todaysAttempts : [QuizAttempt] = [];
    switch (currentAttempts) {
      case (null) { todaysAttempts := [] };
      case (?attempts) {
        todaysAttempts := attempts.filter(func(a : QuizAttempt) : Bool { a.moduleId == moduleId and a.day == today });
      };
    };

    if (todaysAttempts.size() >= 3) {
      return {
        success = false;
        message = "Attempt limit reached for today";
        attemptsRemaining = 0;
      };
    };

    let passed = score * 100 >= totalQuestions * 70; // 70% passing score
    let newAttempt : QuizAttempt = {
      principal = caller;
      moduleId;
      score;
      totalQuestions;
      timestamp = now;
      passed;
      day = today;
    };

    let updatedAttempts = switch (currentAttempts) {
      case (null) { [newAttempt] };
      case (?attempts) { attempts.concat([newAttempt]) };
    };

    quizAttempts.add(caller, updatedAttempts);

    {
      success = true;
      message = "Attempt recorded";
      attemptsRemaining = 3 - todaysAttempts.size() - 1;
    };
  };

  public query ({ caller }) func getAttemptsToday(moduleId : Nat) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view attempt counts");
    };

    let today = nanosecondsToDays(Time.now());
    switch (quizAttempts.get(caller)) {
      case (null) { 0 };
      case (?attempts) {
        let todaysAttempts = attempts.filter(func(a : QuizAttempt) : Bool { a.moduleId == moduleId and a.day == today });
        todaysAttempts.size();
      };
    };
  };

  public query ({ caller }) func getMyScores() : async [QuizScore] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view their scores");
    };

    switch (quizAttempts.get(caller)) {
      case (null) { [] };
      case (?attempts) {
        attempts.map<QuizAttempt, QuizScore>(
          func(attempt : QuizAttempt) : QuizScore {
            {
              moduleId = attempt.moduleId;
              score = attempt.score;
              totalQuestions = attempt.totalQuestions;
              passed = attempt.passed;
              timestamp = attempt.timestamp;
            };
          }
        );
      };
    };
  };

  public query ({ caller }) func getAllScores() : async [AllScoresResult] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only professors can view all scores");
    };

    var allScores : [AllScoresResult] = [];
    for ((student, attempts) in quizAttempts.entries()) {
      for (attempt in attempts.vals()) {
        let scoreResult : AllScoresResult = {
          student = student;
          moduleId = attempt.moduleId;
          score = attempt.score;
          totalQuestions = attempt.totalQuestions;
          passed = attempt.passed;
          timestamp = attempt.timestamp;
        };
        allScores := allScores.concat([scoreResult]);
      };
    };
    allScores;
  };

  // Password-based admin functions (no Internet Identity required)
  public query func adminGetAllScores(username : Text, password : Text) : async [AllScoresResult] {
    if (not checkProfessorAuth(username, password)) {
      Runtime.trap("Unauthorized: Invalid professor credentials");
    };

    var allScores : [AllScoresResult] = [];
    for ((student, attempts) in quizAttempts.entries()) {
      for (attempt in attempts.vals()) {
        let scoreResult : AllScoresResult = {
          student = student;
          moduleId = attempt.moduleId;
          score = attempt.score;
          totalQuestions = attempt.totalQuestions;
          passed = attempt.passed;
          timestamp = attempt.timestamp;
        };
        allScores := allScores.concat([scoreResult]);
      };
    };
    allScores;
  };

  public query func adminGetSignedWaivers(username : Text, password : Text) : async [WaiverRecord] {
    if (not checkProfessorAuth(username, password)) {
      Runtime.trap("Unauthorized: Invalid professor credentials");
    };
    signedWaivers.values().toArray();
  };

  public query func adminGetPendingPayments(username : Text, password : Text) : async [WaiverRecord] {
    if (not checkProfessorAuth(username, password)) {
      Runtime.trap("Unauthorized: Invalid professor credentials");
    };
    var pending : [WaiverRecord] = [];
    for ((student, waiver) in signedWaivers.entries()) {
      let approved = switch (paymentApprovals.get(student)) {
        case (?true) { true };
        case (_) { false };
      };
      if (not approved) {
        pending := pending.concat([waiver]);
      };
    };
    pending;
  };

  public shared func adminApprovePayment(username : Text, password : Text, student : Principal) : async () {
    if (not checkProfessorAuth(username, password)) {
      Runtime.trap("Unauthorized: Invalid professor credentials");
    };
    paymentApprovals.add(student, true);
  };

  // Liability Waiver Functions
  public shared ({ caller }) func signWaiver(name : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can sign waivers");
    };

    let waiver : WaiverRecord = {
      name;
      timestamp = Time.now();
      principal = caller;
    };
    signedWaivers.add(caller, waiver);
  };

  public query ({ caller }) func hasSignedWaiver() : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check waiver status");
    };
    signedWaivers.containsKey(caller);
  };

  public query ({ caller }) func getSignedWaivers() : async [WaiverRecord] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view signed waivers");
    };
    signedWaivers.values().toArray();
  };

  // Payment Approval Functions
  public query ({ caller }) func isPaymentApproved() : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check payment status");
    };
    switch (paymentApprovals.get(caller)) {
      case (?true) { true };
      case (_) { false };
    };
  };

  public shared ({ caller }) func approvePayment(student : Principal) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only professors can approve payments");
    };
    paymentApprovals.add(student, true);
  };

  public shared ({ caller }) func revokePayment(student : Principal) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only professors can revoke payments");
    };
    paymentApprovals.add(student, false);
  };

  public query ({ caller }) func getPendingPayments() : async [WaiverRecord] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only professors can view pending payments");
    };
    // Return waiver records for students who have signed but not yet approved
    var pending : [WaiverRecord] = [];
    for ((student, waiver) in signedWaivers.entries()) {
      let approved = switch (paymentApprovals.get(student)) {
        case (?true) { true };
        case (_) { false };
      };
      if (not approved) {
        pending := pending.concat([waiver]);
      };
    };
    pending;
  };
};
