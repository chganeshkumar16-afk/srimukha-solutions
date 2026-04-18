import List "mo:core/List";
import PortfolioTypes "../types/portfolio";

module {
  public type ClientCase = PortfolioTypes.ClientCase;
  public type Category = PortfolioTypes.Category;

  public func addCase(
    cases : List.List<ClientCase>,
    nextId : Nat,
    projectTitle : Text,
    imageUrl : Text,
    category : Category,
    liveLink : Text,
  ) : ClientCase {
    let newCase : ClientCase = {
      id = nextId;
      projectTitle;
      imageUrl;
      category;
      liveLink;
    };
    cases.add(newCase);
    newCase;
  };

  public func getCase(cases : List.List<ClientCase>, id : Nat) : ?ClientCase {
    cases.find(func(c) { c.id == id });
  };

  public func getAllCases(cases : List.List<ClientCase>) : [ClientCase] {
    cases.toArray();
  };

  public func updateCase(
    cases : List.List<ClientCase>,
    id : Nat,
    projectTitle : Text,
    imageUrl : Text,
    category : Category,
    liveLink : Text,
  ) : Bool {
    let found = cases.findIndex(func(c) { c.id == id });
    switch (found) {
      case null { false };
      case (?idx) {
        cases.put(
          idx,
          {
            id;
            projectTitle;
            imageUrl;
            category;
            liveLink;
          },
        );
        true;
      };
    };
  };

  public func deleteCase(cases : List.List<ClientCase>, id : Nat) : Bool {
    let sizeBefore = cases.size();
    let filtered = cases.filter(func(c) { c.id != id });
    cases.clear();
    cases.append(filtered);
    cases.size() < sizeBefore;
  };

  public func seedSamples(cases : List.List<ClientCase>, nextId : Nat) : Nat {
    let samples : [(Text, Text, Category, Text)] = [
      (
        "E-Commerce Platform",
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800",
        #FullStack,
        "https://example.com/ecommerce",
      ),
      (
        "Banking App Redesign",
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
        #UIUx,
        "https://example.com/banking",
      ),
      (
        "SaaS Dashboard",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
        #FullStack,
        "https://example.com/saas",
      ),
      (
        "Mobile Checkout Flow",
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800",
        #UIUx,
        "https://example.com/checkout",
      ),
    ];
    var id = nextId;
    for ((title, img, cat, link) in samples.values()) {
      ignore addCase(cases, id, title, img, cat, link);
      id += 1;
    };
    id;
  };
};
