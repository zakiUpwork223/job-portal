import {isEmpty} from 'lodash'

export const searchFilter = (query) => {
    let filter = {};
    if(!isEmpty(query)) {
        let filteredQuery = {}
        if(query.page) {
            const {page,limit,...rest} = query
            filteredQuery = rest
        } else {
            filteredQuery = query
        }
        Object.keys(filteredQuery).forEach((key) => {
            filter[key] = filteredQuery[key];
        });
    }
    return filter
}