
DROP DATABASE IF EXISTS chessdle;
CREATE DATABASE chessdle;
USE chessdle;


CREATE TABLE usuario (
    idUsuario INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(254) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL
);


CREATE TABLE tentativa (
    idTentativa INT PRIMARY KEY AUTO_INCREMENT,
    fkUsuario INT NOT NULL,
    acertos INT NOT NULL,
    total INT NOT NULL,
    dtTentativa DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT fk_tentativa_usuario FOREIGN KEY (fkUsuario) REFERENCES usuario(idUsuario)
);


CREATE TABLE resposta (
    fkTentativa INT NOT NULL,
    ordem INT NOT NULL,
    enunciado VARCHAR(500) NOT NULL,
    alternativaEscolhida VARCHAR(500) NOT NULL,
    alternativaCorreta VARCHAR(500) NOT NULL,
    acertou TINYINT NOT NULL,
    PRIMARY KEY (fkTentativa, ordem),
    CONSTRAINT fk_resposta_tentativa FOREIGN KEY (fkTentativa) REFERENCES tentativa(idTentativa),
    CONSTRAINT chk_acertou CHECK (acertou IN (0, 1))
);


select * from resposta;
