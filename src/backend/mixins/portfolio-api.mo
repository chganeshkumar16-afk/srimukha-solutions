import List "mo:core/List";
import PortfolioLib "../lib/portfolio";

mixin (
  cases : List.List<PortfolioLib.ClientCase>,
  seedCaseId : Nat,
) {
  var nextCaseId : Nat = seedCaseId;

  public query func listPortfolioItems() : async [PortfolioLib.ClientCase] {
    PortfolioLib.getAllCases(cases);
  };

  public query func getPortfolioItem(id : Nat) : async ?PortfolioLib.ClientCase {
    PortfolioLib.getCase(cases, id);
  };

  public func addPortfolioItem(
    projectTitle : Text,
    imageUrl : Text,
    category : PortfolioLib.Category,
    liveLink : Text,
  ) : async PortfolioLib.ClientCase {
    let newCase = PortfolioLib.addCase(cases, nextCaseId, projectTitle, imageUrl, category, liveLink);
    nextCaseId += 1;
    newCase;
  };

  public func updatePortfolioItem(
    id : Nat,
    projectTitle : Text,
    imageUrl : Text,
    category : PortfolioLib.Category,
    liveLink : Text,
  ) : async Bool {
    PortfolioLib.updateCase(cases, id, projectTitle, imageUrl, category, liveLink);
  };

  public func deletePortfolioItem(id : Nat) : async Bool {
    PortfolioLib.deleteCase(cases, id);
  };
};
