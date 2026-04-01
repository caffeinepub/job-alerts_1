import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Int "mo:core/Int";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import List "mo:core/List";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  // Initialize the user system state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type JobId = Nat;

  module Job {
    public type Job = {
      id : Nat;
      title : Text;
      company : Text;
      location : Text;
      category : Text;
      description : Text;
      salaryRange : Text;
      applyLink : Text;
      postedAt : Int;
      isActive : Bool;
    };

    public func compare(job1 : Job, job2 : Job) : Order.Order {
      Int.compare(job2.postedAt, job1.postedAt);
    };

    public func compareByLink(job1 : Job, job2 : Job) : Order.Order {
      Text.compare(job1.applyLink, job2.applyLink);
    };
  };

  let jobs : Map.Map<JobId, Job.Job> = Map.empty();
  var nextJobId = 0;

  func getNextJobId() : JobId {
    let id = nextJobId;
    nextJobId += 1;
    id;
  };

  type JobUpdate = {
    id : JobId;
    title : Text;
    company : Text;
    location : Text;
    category : Text;
    description : Text;
    salaryRange : Text;
    applyLink : Text;
    isActive : Bool;
  };

  // User profile management
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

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

  // Admin-only job management functions
  public shared ({ caller }) func createJob(jobData : Job.Job) : async JobId {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can create jobs");
    };
    let newJob : Job.Job = {
      jobData with
      id = getNextJobId();
      postedAt = Time.now();
    };
    jobs.add(newJob.id, newJob);
    newJob.id;
  };

  public shared ({ caller }) func updateJob(jobUpdate : JobUpdate) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update jobs");
    };
    switch (jobs.get(jobUpdate.id)) {
      case (null) { Runtime.trap("Job not found") };
      case (?existingJob) {
        let updatedJob : Job.Job = {
          existingJob with
          title = jobUpdate.title;
          company = jobUpdate.company;
          location = jobUpdate.location;
          category = jobUpdate.category;
          description = jobUpdate.description;
          salaryRange = jobUpdate.salaryRange;
          applyLink = jobUpdate.applyLink;
          isActive = jobUpdate.isActive;
        };
        jobs.add(jobUpdate.id, updatedJob);
      };
    };
  };

  public shared ({ caller }) func deleteJob(jobId : JobId) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete jobs");
    };
    if (not jobs.containsKey(jobId)) { Runtime.trap("Job not found") };
    jobs.remove(jobId);
  };

  // Public query functions - accessible to everyone including guests
  public query ({ caller }) func getJob(id : JobId) : async Job.Job {
    switch (jobs.get(id)) {
      case (null) { Runtime.trap("Job not found") };
      case (?job) {
        // Public can only view active jobs, admins can view all
        if (not job.isActive and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Job not found");
        };
        job;
      };
    };
  };

  // Admin-only: view all jobs including inactive ones
  public query ({ caller }) func getAllJobs() : async [Job.Job] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all jobs");
    };
    jobs.values().toArray().sort();
  };

  // Public: view active jobs only
  public query ({ caller }) func getActiveJobs() : async [Job.Job] {
    jobs.values().toArray().filter(func(job) { job.isActive }).sort();
  };

  public query ({ caller }) func searchActiveJobsByKeyword(keyword : Text) : async [Job.Job] {
    jobs.values().toArray().filter(func(job) { job.isActive and (job.title.contains(#text keyword) or job.company.contains(#text keyword) or job.location.contains(#text keyword)) }).sort();
  };

  public query ({ caller }) func filterActiveJobsByCategory(category : Text) : async [Job.Job] {
    jobs.values().toArray().filter(func(job) { job.isActive and job.category == category }).sort();
  };

  public query ({ caller }) func searchActiveJobsByCategoryAndKeyword(category : Text, keyword : Text) : async [Job.Job] {
    jobs.values().toArray().filter(func(job) { job.isActive and job.category == category and (job.title.contains(#text keyword) or job.company.contains(#text keyword) or job.location.contains(#text keyword)) }).sort();
  };

  public query ({ caller }) func getLatestActiveJobs(limit : Nat) : async [Job.Job] {
    let activeJobs = jobs.values().toArray().filter(func(job) { job.isActive });
    if (activeJobs.isEmpty()) { return [] };
    let sortedJobs = activeJobs.sort();
    let limitNat = Nat.min(limit, sortedJobs.size().toInt().toNat());
    sortedJobs.sliceToArray(0, limitNat);
  };

  public query ({ caller }) func getActiveJobsByCategorySortedByLink(category : Text) : async [Job.Job] {
    jobs.values().toArray().filter(func(job) { job.isActive and job.category == category }).sort(Job.compareByLink);
  };

  public query ({ caller }) func getAllActiveJobsSortedByCategoryAndDate() : async [Job.Job] {
    jobs.values().toArray().filter(func(job) { job.isActive }).sort();
  };

  public query ({ caller }) func getActiveJobsBySalaryRange(salaryRange : Text) : async [Job.Job] {
    jobs.values().toArray().filter(func(job) { job.isActive and job.salaryRange == salaryRange }).sort();
  };
};
