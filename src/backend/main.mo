import List "mo:core/List";
import PortfolioLib "lib/portfolio";
import LeadsLib "lib/leads";
import TestimonialsLib "lib/testimonials";
import ServicesLib "lib/services";
import PortfolioMixin "mixins/portfolio-api";
import LeadsMixin "mixins/leads-api";
import TestimonialsMixin "mixins/testimonials-api";
import ServicesMixin "mixins/services-api";

actor {
  var cases = List.empty<PortfolioLib.ClientCase>();
  var initCaseId : Nat = PortfolioLib.seedSamples(cases, 0);

  var leads = List.empty<LeadsLib.Lead>();

  var testimonials = List.empty<TestimonialsLib.Testimonial>();
  var initTestimonialId : Nat = TestimonialsLib.seedSamples(testimonials, 0);

  var serviceItems = List.empty<ServicesLib.Service>();
  var templateItems = List.empty<ServicesLib.ServiceTemplate>();
  var initServiceId : Nat = 0;
  var initTemplateId : Nat = 0;

  do {
    let (sid, tid) = ServicesLib.seedSamples(serviceItems, templateItems, 0, 0);
    initServiceId := sid;
    initTemplateId := tid;
  };

  include PortfolioMixin(cases, initCaseId);
  include LeadsMixin(leads, 0);
  include TestimonialsMixin(testimonials, initTestimonialId);
  include ServicesMixin(serviceItems, templateItems, initServiceId, initTemplateId);
};
