module {
  public type ServiceCategory = {
    #Ads;
    #VideoEditing;
    #Animations;
    #Thumbnails;
    #Albums;
    #SocialMediaPost;
    #ImageEditing;
    #DataEntry;
  };

  public type ServiceTemplate = {
    id : Nat;
    serviceCategory : ServiceCategory;
    title : Text;
    description : Text;
    imageUrl : Text;
    tags : [Text];
  };

  public type Service = {
    id : Nat;
    category : ServiceCategory;
    name : Text;
    icon : Text;
    description : Text;
    templates : [Nat];
  };
};
