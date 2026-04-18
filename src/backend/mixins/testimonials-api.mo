import List "mo:core/List";
import TestimonialsLib "../lib/testimonials";

mixin (
  testimonials : List.List<TestimonialsLib.Testimonial>,
  seedTestimonialId : Nat,
) {
  var nextTestimonialId : Nat = seedTestimonialId;

  public query func listTestimonials() : async [TestimonialsLib.Testimonial] {
    TestimonialsLib.getAllTestimonials(testimonials);
  };

  public query func getTestimonial(id : Nat) : async ?TestimonialsLib.Testimonial {
    TestimonialsLib.getTestimonial(testimonials, id);
  };

  public func addTestimonial(
    clientName : Text,
    company : Text,
    text : Text,
    rating : Nat,
  ) : async TestimonialsLib.Testimonial {
    let t = TestimonialsLib.addTestimonial(testimonials, nextTestimonialId, clientName, company, text, rating);
    nextTestimonialId += 1;
    t;
  };

  public func updateTestimonial(
    id : Nat,
    clientName : Text,
    company : Text,
    text : Text,
    rating : Nat,
  ) : async Bool {
    TestimonialsLib.updateTestimonial(testimonials, id, clientName, company, text, rating);
  };

  public func deleteTestimonial(id : Nat) : async Bool {
    TestimonialsLib.deleteTestimonial(testimonials, id);
  };
};
