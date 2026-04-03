import Time "mo:core/Time";
import Array "mo:core/Array";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

actor {
  type ScoringEvent = {
    timestamp : Time.Time;
    team : Text;
    points : Nat;
  };

  type Game = {
    homeTeam : Text;
    awayTeam : Text;
    homeScore : Nat;
    awayScore : Nat;
    startTime : ?Time.Time;
    events : [ScoringEvent];
  };

  var currentGame : ?Game = null;
  let gameHistory = List.empty<Game>();

  public shared ({ caller }) func createGame(homeTeam : Text, awayTeam : Text) : async () {
    let newGame : Game = {
      homeTeam;
      awayTeam;
      homeScore = 0;
      awayScore = 0;
      startTime = null;
      events = [];
    };
    currentGame := ?newGame;
  };

  public shared ({ caller }) func logScore(team : Text, points : Nat) : async () {
    if (points < 1 or points > 3) {
      Runtime.trap("Points must be 1, 2, or 3");
    };

    currentGame := switch (currentGame) {
      case (null) { Runtime.trap("No active game") };
      case (?game) {
        let newEvent = {
          timestamp = Time.now();
          team;
          points;
        };
        let updatedEvents = game.events.concat([newEvent]);
        let (homeScore, awayScore) = if (team == game.homeTeam) {
          (game.homeScore + points, game.awayScore);
        } else if (team == game.awayTeam) {
          (game.homeScore, game.awayScore + points);
        } else {
          Runtime.trap("Invalid team name");
        };

        ?{
          game with
          homeScore;
          awayScore;
          events = updatedEvents;
        };
      };
    };
  };

  public shared ({ caller }) func undoLastScore() : async () {
    currentGame := switch (currentGame) {
      case (null) { Runtime.trap("No active game") };
      case (?game) {
        if (game.events.size() == 0) {
          Runtime.trap("No scoring events to undo");
        };
        let newEvents = game.events.sliceToArray(0, game.events.size() - 1);
        let lastEvent = game.events[game.events.size() - 1];
        let (homeScore, awayScore) = if (lastEvent.team == game.homeTeam) {
          (game.homeScore - lastEvent.points, game.awayScore);
        } else {
          (game.homeScore, game.awayScore - lastEvent.points);
        };
        ?{
          game with
          homeScore;
          awayScore;
          events = newEvents;
        };
      };
    };
  };

  public shared ({ caller }) func resetGame() : async () {
    currentGame := switch (currentGame) {
      case (null) { Runtime.trap("No active game") };
      case (?game) {
        ?{
          game with
          homeScore = 0;
          awayScore = 0;
          events = [];
        };
      };
    };
  };

  public shared ({ caller }) func startTimer() : async () {
    currentGame := switch (currentGame) {
      case (null) { Runtime.trap("No active game") };
      case (?game) {
        ?{
          game with
          startTime = ?Time.now();
        };
      };
    };
  };

  public shared ({ caller }) func stopTimer() : async () {
    currentGame := switch (currentGame) {
      case (null) { Runtime.trap("No active game") };
      case (?game) {
        ?{
          game with
          startTime = null;
        };
      };
    };
  };

  public shared ({ caller }) func updateTeamNames(homeTeam : Text, awayTeam : Text) : async () {
    currentGame := switch (currentGame) {
      case (null) { Runtime.trap("No active game") };
      case (?game) {
        ?{
          game with
          homeTeam;
          awayTeam;
        };
      };
    };
  };

  public shared ({ caller }) func saveGame() : async () {
    switch (currentGame) {
      case (null) { Runtime.trap("No active game") };
      case (?game) {
        gameHistory.add(game);
        currentGame := null;
      };
    };
  };

  public query ({ caller }) func getCurrentGame() : async ?Game {
    currentGame;
  };

  public query ({ caller }) func getGameHistory() : async [Game] {
    gameHistory.toArray();
  };
};
