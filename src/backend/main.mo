import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Text "mo:core/Text";

actor {
  public query ({ caller }) func heartbeat() : async Text {
    "Hello World";
  };

  public query ({ caller }) func whoami() : async Principal {
    if (caller.isAnonymous()) {
      Runtime.trap(
        "Your browser doesn't allow local development with the anonymous principal. Please create and use a test identity for local development.",
      );
    };
    caller;
  };

  public query ({ caller }) func whoamiText() : async Text {
    if (caller.isAnonymous()) {
      Runtime.trap(
        "Your browser doesn't allow local development with the anonymous principal. Please create and use a test identity for local development.",
      );
    };
    caller.toText();
  };
};
