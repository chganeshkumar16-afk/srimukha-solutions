import List "mo:core/List";
import Time "mo:core/Time";
import LeadsLib "../lib/leads";

mixin (
  leads : List.List<LeadsLib.Lead>,
  seedLeadId : Nat,
) {
  var nextLeadId : Nat = seedLeadId;

  public func submitLead(
    name : Text,
    email : Text,
    projectType : Text,
    budget : Text,
  ) : async LeadsLib.Lead {
    let lead = LeadsLib.submitLead(leads, nextLeadId, name, email, projectType, budget, Time.now());
    nextLeadId += 1;
    lead;
  };

  public query func listLeads() : async [LeadsLib.Lead] {
    LeadsLib.getAllLeads(leads);
  };

  public func deleteLead(id : Nat) : async Bool {
    LeadsLib.deleteLead(leads, id);
  };
};
