import axios from "axios";
import { loadable } from "jotai/utils";
import { atom } from "jotai";

const api = "https://to-dos-api.softclub.tj/api/to-dos";

const refreshAtom = atom(0);

export const getDataAtom = atom(async (get) => {
    get(refreshAtom); 
    try {
        const { data } = await axios.get(api);
        return data.data; 
    } catch (error) {
        console.error(error);
        throw error; 
    }
});

export const deleteDataAtom = atom(null, async (get, set, id) => {
    try {
        await axios.delete(`${api}?id=${id}`);
        set(refreshAtom, (prev) => prev + 1);
    } catch (error) {
        console.error(error);
    }
});

export const getLoadebleAtom = loadable(getDataAtom);