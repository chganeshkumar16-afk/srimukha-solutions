import List "mo:core/List";
import ServicesLib "../lib/services";

mixin (
  services : List.List<ServicesLib.Service>,
  templates : List.List<ServicesLib.ServiceTemplate>,
  seedServiceId : Nat,
  seedTemplateId : Nat,
) {
  var nextServiceId : Nat = seedServiceId;
  var nextTemplateId : Nat = seedTemplateId;

  // ── Service queries ────────────────────────────────────────────────────────

  public query func listServices() : async [ServicesLib.Service] {
    ServicesLib.getAllServices(services);
  };

  public query func getService(id : Nat) : async ?ServicesLib.Service {
    ServicesLib.getService(services, id);
  };

  // ── Service updates ────────────────────────────────────────────────────────

  public func addService(
    category : ServicesLib.ServiceCategory,
    name : Text,
    icon : Text,
    description : Text,
    templates_ : [Nat],
  ) : async ServicesLib.Service {
    let s = ServicesLib.addService(services, nextServiceId, category, name, icon, description, templates_);
    nextServiceId += 1;
    s;
  };

  public func updateService(
    id : Nat,
    category : ServicesLib.ServiceCategory,
    name : Text,
    icon : Text,
    description : Text,
    templates_ : [Nat],
  ) : async Bool {
    ServicesLib.updateService(services, id, category, name, icon, description, templates_);
  };

  public func deleteService(id : Nat) : async Bool {
    ServicesLib.deleteService(services, id);
  };

  // ── Template queries ───────────────────────────────────────────────────────

  public query func listTemplates() : async [ServicesLib.ServiceTemplate] {
    ServicesLib.getAllTemplates(templates);
  };

  public query func listTemplatesByCategory(category : ServicesLib.ServiceCategory) : async [ServicesLib.ServiceTemplate] {
    ServicesLib.getTemplatesByCategory(templates, category);
  };

  public query func getTemplate(id : Nat) : async ?ServicesLib.ServiceTemplate {
    ServicesLib.getTemplate(templates, id);
  };

  // ── Template updates ───────────────────────────────────────────────────────

  public func addTemplate(
    serviceCategory : ServicesLib.ServiceCategory,
    title : Text,
    description : Text,
    imageUrl : Text,
    tags : [Text],
  ) : async ServicesLib.ServiceTemplate {
    let t = ServicesLib.addTemplate(templates, nextTemplateId, serviceCategory, title, description, imageUrl, tags);
    nextTemplateId += 1;
    t;
  };

  public func updateTemplate(
    id : Nat,
    serviceCategory : ServicesLib.ServiceCategory,
    title : Text,
    description : Text,
    imageUrl : Text,
    tags : [Text],
  ) : async Bool {
    ServicesLib.updateTemplate(templates, id, serviceCategory, title, description, imageUrl, tags);
  };

  public func deleteTemplate(id : Nat) : async Bool {
    ServicesLib.deleteTemplate(templates, id);
  };
};
