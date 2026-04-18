module {
  public type Category = {
    #UIUx;
    #FullStack;
  };

  public type ClientCase = {
    id : Nat;
    projectTitle : Text;
    imageUrl : Text;
    category : Category;
    liveLink : Text;
  };
};
