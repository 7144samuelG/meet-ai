
import { DEFAULT_PAGE } from "@/constants";
import { createLoader } from "nuqs";
import{parseAsString, parseAsInteger} from "nuqs/server";
 export const useAgentFilters={
    
        search:parseAsString.withDefault("").withOptions({clearOnDefault:true}),
        page:parseAsInteger.withDefault(DEFAULT_PAGE).withOptions({clearOnDefault:true})
    
}
export const LoadSearchParameters=createLoader(useAgentFilters)