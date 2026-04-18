import Common "common";

module {
  public type Lead = {
    id : Nat;
    name : Text;
    email : Text;
    projectType : Text;
    budget : Text;
    submittedAt : Common.Timestamp;
  };
};
