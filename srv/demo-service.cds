using { demo as demoval } from '../db/demo';

service CatalogService @(path:'/browse', requires:'authenticated-user') {

    @restrict: [
        {
            grant: 'READ',
            to: 'BookViewer'
        },
        {
            grant: ['READ', 'CREATE', 'UPDATE', 'DELETE'],
            to: 'BookAdmin'
        }
    ]
    entity Books as projection on demoval.Books;
}