import List "mo:core/List";
import LeadsTypes "../types/leads";
import Common "../types/common";

module {
  public type Lead = LeadsTypes.Lead;

  public func submitLead(
    leads : List.List<Lead>,
    nextId : Nat,
    name : Text,
    email : Text,
    projectType : Text,
    budget : Text,
    submittedAt : Common.Timestamp,
  ) : Lead {
    let newLead : Lead = {
      id = nextId;
      name;
      email;
      projectType;
      budget;
      submittedAt;
    };
    leads.add(newLead);
    newLead;
  };

  public func getAllLeads(leads : List.List<Lead>) : [Lead] {
    leads.toArray();
  };

  public func deleteLead(leads : List.List<Lead>, id : Nat) : Bool {
    let sizeBefore = leads.size();
    let filtered = leads.filter(func(l) { l.id != id });
    leads.clear();
    leads.append(filtered);
    leads.size() < sizeBefore;
  };
};
