const db = require('../config/database');


function listarTodos () {
    return new Promise ((resolve, reject) =>{
        const sql = 'SELECT * FROM Coisa';

        db.all(sql, [], (erro, linhas) => {
        if (erro) {
        reject(erro);    
      } else {
        resolve(linhas); 
      }
        });
    });
};


function buscarPorId(idc) {
  return new Promise((resolve, reject) => {

    const sql = 'SELECT * FROM Coisa WHERE rowid = ?';

    db.get(sql, [idc], (erro, linha) => {
      if (erro) {
        reject(erro);
      } else {
        resolve(linha); 
      }
    });
  });
}


function criar(dados) {
  return new Promise((resolve, reject) => {

    const { nomec, tipoc, valor, DTcoisa, qtdC} = dados;

    const sql = `
      INSERT INTO Coisa (nomec, tipoc, valor, DTcoisa, qtdC)
      VALUES (?, ?, ?, ?, ?)
    `;
    

    db.run(sql, [nomec, tipoc, valor, DTcoisa, qtdC], function(erro) {
      if (erro) {
        reject(erro);
      } else {
    
        resolve({
          idc: this.lastID,
          nomec,
          tipoc,
          valor,
          DTcoisa,
          qtdC
        });
      }
    });
  });
}


function atualizar(idc, dados) {
  return new Promise((resolve, reject) => {
    const { nomec, tipoc, valor, DTcoisa, qtdC } = dados;

    const sql = `
      UPDATE Coisa 
      SET nomec = ?, tipoc = ?, valor = ?, DTcoisa = ?, qtdC = ?
      WHERE rowid = ?
    `;
    

    db.run(sql, [nomec, tipoc, valor, DTcoisa, qtdC, idc], function(erro) {
      if (erro) {
        reject(erro);
      } else if (this.changes === 0) {

        resolve(null);
      } else {

        resolve({ idc, nomec, tipoc, valor, DTcoisa, qtdC});
      }
    });
  });
}


function deletar(idc) {
  return new Promise((resolve, reject) => {

    const sql = 'DELETE FROM Coisa WHERE rowid = ?';
    
    db.run(sql, [idc], function(erro) {
      if (erro) {
        reject(erro);
      } else {

        resolve(this.changes > 0);
      }
    });
  });
}


function buscarPortipoc(tipoc) {
  return new Promise((resolve, reject) => {

    const sql = 'SELECT * FROM Coisa WHERE tipoc LIKE ?';
    
    db.all(sql, [`%${tipoc}%`], (erro, linhas) => {
      if (erro) {
        reject(erro);
      } else {
        resolve(linhas);
      }
    });
  });
}


module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  buscarPortipoc
};