import * as HttpResponse from "../utils/http-helper";
import * as clubsRepository from "../repositories/clubs-repository";
export const getClubsService =  async () => {
    const data = await clubsRepository.findAllClubs();
    const response = HttpResponse.ok(data);
    return response;
}