import List "mo:core/List";
import TestimonialsTypes "../types/testimonials";

module {
  public type Testimonial = TestimonialsTypes.Testimonial;

  public func addTestimonial(
    testimonials : List.List<Testimonial>,
    nextId : Nat,
    clientName : Text,
    company : Text,
    text : Text,
    rating : Nat,
  ) : Testimonial {
    let newTestimonial : Testimonial = {
      id = nextId;
      clientName;
      company;
      text;
      rating;
    };
    testimonials.add(newTestimonial);
    newTestimonial;
  };

  public func getTestimonial(testimonials : List.List<Testimonial>, id : Nat) : ?Testimonial {
    testimonials.find(func(t) { t.id == id });
  };

  public func getAllTestimonials(testimonials : List.List<Testimonial>) : [Testimonial] {
    testimonials.toArray();
  };

  public func updateTestimonial(
    testimonials : List.List<Testimonial>,
    id : Nat,
    clientName : Text,
    company : Text,
    text : Text,
    rating : Nat,
  ) : Bool {
    let found = testimonials.findIndex(func(t) { t.id == id });
    switch (found) {
      case null { false };
      case (?idx) {
        testimonials.put(
          idx,
          {
            id;
            clientName;
            company;
            text;
            rating;
          },
        );
        true;
      };
    };
  };

  public func deleteTestimonial(testimonials : List.List<Testimonial>, id : Nat) : Bool {
    let sizeBefore = testimonials.size();
    let filtered = testimonials.filter(func(t) { t.id != id });
    testimonials.clear();
    testimonials.append(filtered);
    testimonials.size() < sizeBefore;
  };

  public func seedSamples(testimonials : List.List<Testimonial>, nextId : Nat) : Nat {
    let samples : [(Text, Text, Text, Nat)] = [
      (
        "Priya Sharma",
        "NovaPay Fintech",
        "Srimukha Solutions transformed our payment portal into a seamless, on-chain experience. The attention to UX detail is unmatched — our conversion rate jumped 40% in the first quarter.",
        5,
      ),
      (
        "Marcus Okafor",
        "Zenith SaaS",
        "The team delivered a stunning dashboard redesign ahead of schedule. They truly understand how design and engineering intersect at scale. Our user retention has never been higher.",
        5,
      ),
      (
        "Elena Vasquez",
        "Luminary Retail",
        "Working with Srimukha felt like having an in-house design studio. Every pixel was intentional. Our mobile checkout flow now feels world-class and our cart abandonment dropped significantly.",
        4,
      ),
      (
        "James Thornton",
        "Apex Capital Group",
        "We needed a complete overhaul of our banking app and Srimukha delivered beyond expectations. Clean, accessible, and built to last. A genuinely exceptional team.",
        5,
      ),
    ];
    var id = nextId;
    for ((name, company, text, rating) in samples.values()) {
      ignore addTestimonial(testimonials, id, name, company, text, rating);
      id += 1;
    };
    id;
  };
};
