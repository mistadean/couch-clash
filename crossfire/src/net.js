/* Phones and TV talk over the same free PeerJS link the rest of Couch Clash uses. */
const PRE='ccxfire-v1-';
function peerOpts(){const o={debug:0};if(QS.get('peerhost')){o.host=QS.get('peerhost');o.port=+(QS.get('peerport')||443);o.path=QS.get('peerpath')||'/';o.secure=location.protocol==='https:'}return o}
const tell=(c,m)=>{if(c&&c.open)try{c.send(m)}catch(e){}};
