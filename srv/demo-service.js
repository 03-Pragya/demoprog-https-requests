const cds = require('@sap/cds');
const log = cds.log();

module.exports = function(srv){

    srv.after('READ','Books', each => {
        // --- 1. PLUG IN THE LOGS HERE ---
        log.info("This is Info log");
        log.warn("This is warning log");
        log.error("This is error log");
        
        if(each.stock < 50){
            each.status = 'stock less than 50';
        } 
    });

    srv.before('CREATE','Books', async(req) => {
        const {Book} = cds.entities;
        const {id, title} = req.data;
        const db = srv.transaction(req);
        let {Books} = srv.entities;
        
        console.log("Books info after update", JSON.stringify(Books));
    });

};