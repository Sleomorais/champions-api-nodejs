import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statistics-model";

const database: PlayerModel[] = [
  {
    "id": 1,
    "name": "Lionel Messi",
    "club": "Inter Miami",
    "nationality": "Argentina",
    "position": "Forward",
    "statistics": {
      "Overall": 93,
      "Pace": 85,
      "Shooting": 92,
      "Passing": 91,
      "Dribbling": 96,
      "Defending": 40,
      "Physical": 65
    }
  },
  {
    "id": 2,
    "name": "Cristiano Ronaldo",
    "club": "Al-Nassr",
    "nationality": "Portugal",
    "position": "Forward",
    "statistics": {
      "Overall": 91,
      "Pace": 87,
      "Shooting": 94,
      "Passing": 82,
      "Dribbling": 88,
      "Defending": 38,
      "Physical": 80
    }
  },
  {
    "id": 3,
    "name": "Kylian Mbappé",
    "club": "Paris Saint-Germain",
    "nationality": "France",
    "position": "Forward",
    "statistics": {
      "Overall": 92,
      "Pace": 97,
      "Shooting": 90,
      "Passing": 82,
      "Dribbling": 92,
      "Defending": 36,
      "Physical": 78
    }
  },
  {
    "id": 4,
    "name": "Erling Haaland",
    "club": "Manchester City",
    "nationality": "Norway",
    "position": "Forward",
    "statistics": {
      "Overall": 91,
      "Pace": 89,
      "Shooting": 94,
      "Passing": 75,
      "Dribbling": 82,
      "Defending": 45,
      "Physical": 92
    }
  },
  {
    "id": 5,
    "name": "Kevin De Bruyne",
    "club": "Napoli",
    "nationality": "Belgium",
    "position": "Midfielder",
    "statistics": {
      "Overall": 91,
      "Pace": 76,
      "Shooting": 86,
      "Passing": 94,
      "Dribbling": 88,
      "Defending": 64,
      "Physical": 78
    }
  },
  {
    "id": 6,
    "name": "Neymar Jr",
    "club": "Santos FC",
    "nationality": "Brazil",
    "position": "Forward",
    "statistics": {
      "Overall": 90,
      "Pace": 88,
      "Shooting": 87,
      "Passing": 86,
      "Dribbling": 95,
      "Defending": 38,
      "Physical": 63
    }
  },
  {
    "id": 7,
    "name": "Robert Lewandowski",
    "club": "Barcelona",
    "nationality": "Poland",
    "position": "Forward",
    "statistics": {
      "Overall": 91,
      "Pace": 78,
      "Shooting": 94,
      "Passing": 80,
      "Dribbling": 86,
      "Defending": 42,
      "Physical": 84
    }
  },
  {
    "id": 8,
    "name": "Karim Benzema",
    "club": "Al-Ittihad",
    "nationality": "France",
    "position": "Forward",
    "statistics": {
      "Overall": 90,
      "Pace": 78,
      "Shooting": 92,
      "Passing": 84,
      "Dribbling": 88,
      "Defending": 40,
      "Physical": 78
    }
  },
  {
    "id": 9,
    "name": "Luka Modrić",
    "club": "Real Madrid",
    "nationality": "Croatia",
    "position": "Midfielder",
    "statistics": {
      "Overall": 89,
      "Pace": 74,
      "Shooting": 78,
      "Passing": 92,
      "Dribbling": 90,
      "Defending": 72,
      "Physical": 66
    }
  },
  {
    "id": 10,
    "name": "Pedri",
    "club": "Barcelona",
    "nationality": "Spain",
    "position": "Midfielder",
    "statistics": {
      "Overall": 86,
      "Pace": 78,
      "Shooting": 74,
      "Passing": 88,
      "Dribbling": 90,
      "Defending": 62,
      "Physical": 68
    }
  },
  {
    "id": 11,
    "name": "Jude Bellingham",
    "club": "Real Madrid",
    "nationality": "England",
    "position": "Midfielder",
    "statistics": {
      "Overall": 88,
      "Pace": 82,
      "Shooting": 84,
      "Passing": 85,
      "Dribbling": 86,
      "Defending": 76,
      "Physical": 84
    }
  },
  {
    "id": 12,
    "name": "Virgil van Dijk",
    "club": "Liverpool",
    "nationality": "Netherlands",
    "position": "Defender",
    "statistics": {
      "Overall": 90,
      "Pace": 75,
      "Shooting": 60,
      "Passing": 80,
      "Dribbling": 70,
      "Defending": 93,
      "Physical": 88
    }
  },
  {
    "id": 13,
    "name": "Thiago Silva",
    "club": "Chelsea",
    "nationality": "Brazil",
    "position": "Defender",
    "statistics": {
      "Overall": 86,
      "Pace": 60,
      "Shooting": 55,
      "Passing": 78,
      "Dribbling": 70,
      "Defending": 90,
      "Physical": 77
    }
  },
  {
    "id": 14,
    "name": "Marquinhos",
    "club": "Paris Saint-Germain",
    "nationality": "Brazil",
    "position": "Defender",
    "statistics": {
      "Overall": 88,
      "Pace": 77,
      "Shooting": 55,
      "Passing": 78,
      "Dribbling": 73,
      "Defending": 90,
      "Physical": 81
    }
  },
  {
    "id": 15,
    "name": "Joshua Kimmich",
    "club": "Bayern Munich",
    "nationality": "Germany",
    "position": "Midfielder",
    "statistics": {
      "Overall": 89,
      "Pace": 74,
      "Shooting": 78,
      "Passing": 90,
      "Dribbling": 84,
      "Defending": 84,
      "Physical": 82
    }
  },
  {
    "id": 16,
    "name": "Casemiro",
    "club": "Manchester United",
    "nationality": "Brazil",
    "position": "Midfielder",
    "statistics": {
      "Overall": 88,
      "Pace": 65,
      "Shooting": 72,
      "Passing": 78,
      "Dribbling": 75,
      "Defending": 90,
      "Physical": 88
    }
  },
  {
    "id": 17,
    "name": "Mohamed Salah",
    "club": "Liverpool",
    "nationality": "Egypt",
    "position": "Forward",
    "statistics": {
      "Overall": 90,
      "Pace": 93,
      "Shooting": 88,
      "Passing": 82,
      "Dribbling": 90,
      "Defending": 45,
      "Physical": 75
    }
  },
  {
    "id": 18,
    "name": "Harry Kane",
    "club": "Bayern Munich",
    "nationality": "England",
    "position": "Forward",
    "statistics": {
      "Overall": 90,
      "Pace": 74,
      "Shooting": 94,
      "Passing": 86,
      "Dribbling": 84,
      "Defending": 45,
      "Physical": 82
    }
  },
  {
    "id": 19,
    "name": "David Beckham",
    "club": "Retired",
    "nationality": "England",
    "position": "Midfielder",
    "statistics": {
      "Overall": 85,
      "Pace": 76,
      "Shooting": 82,
      "Passing": 90,
      "Dribbling": 84,
      "Defending": 70,
      "Physical": 72
    }
  },
  {
    "id": 20,
    "name": "Ronaldinho",
    "club": "Retired",
    "nationality": "Brazil",
    "position": "Midfielder",
    "statistics": {
      "Overall": 94,
      "Pace": 90,
      "Shooting": 88,
      "Passing": 92,
      "Dribbling": 97,
      "Defending": 42,
      "Physical": 78
    }
  }
];

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
    return database;
}

export const findPlayerById = async (id: number): Promise<PlayerModel | undefined> => {
    return database.find(player => player.id === id);
}

export const insertPlayer = async (player: PlayerModel) => {
  database.push(player);
  return player;
}

export const deleteOnePlayer = async (id: number) => {
  const index = database.findIndex(p => p.id === id);
  if(index !== -1){
    database.splice(index, 1);
    return true;
  }else{
    return false;
  }
}

export const findAndModifyPlayer = async (id: number, statistics: StatisticsModel): Promise<PlayerModel> => {
  const index = database.findIndex(p => p.id === id);

  if(index !== -1){
    database[index].statistics = statistics;
  }

  return database[index];
}
//get players by id