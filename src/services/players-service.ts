import * as HttpResponse from "../utils/http-helper";
import * as playersRepository from "../repositories/players-repository";
import { PlayerModel } from "../models/player-model";
import { response } from "express";
import { StatisticsModel } from "../models/statistics-model";

export const getPlayerService = async () => {
    const data = await playersRepository.findAllPlayers();
    let response = null;

    if(data){
        response = await HttpResponse.ok(data);
    }else{
        response = await HttpResponse.noContent();
    }
    return response;
}


export const getPlayerByIdService = async (id: number) => {
    const data = await playersRepository.findPlayerById(id);
    let response = null;

    if(data){
        response = await HttpResponse.ok(data);
    }else{
        response = await HttpResponse.noContent();
    }
    return response;
}

export const createPlayerService = async (player: PlayerModel) => {
    
    let response = null;

    if(Object.keys(player).length !== 0){
        await playersRepository.insertPlayer(player);
        response = await HttpResponse.created();
    }else{
        response = await HttpResponse.badRequest();
    }

    return response;
};

export const deletePlayerService = async (id: number) => {
    let response = null;
    const isDeleted =await playersRepository.deleteOnePlayer(id);
    
    if(isDeleted){
        response = await HttpResponse.ok({message: "Player deleted successfully"});
    }else{
        response = await HttpResponse.badRequest();
    }
    return response;
}

export const updatePlayerService = async (id: number, statistics: StatisticsModel) => {
    const data = await playersRepository.findAndModifyPlayer(id, statistics);
    let response = null;

    if(Object.keys(data).length === 0){
        response = await HttpResponse.badRequest();
        return response;
    }else{
        response = await HttpResponse.ok(data);
        return response;
    }
}


// Como encontrar erros mais fáceos