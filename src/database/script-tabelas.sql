-- Recria somente o banco do Entre lances. Apaga as contas e os resultados existentes.
-- Estrutura baseada no exemplo tlouwiki.sql: IDs, chaves estrangeiras e validações.
DROP DATABASE IF EXISTS chessdle;
CREATE DATABASE chessdle CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE chessdle;

CREATE TABLE usuario (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(254) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL
);

CREATE TABLE quiz_tentativa (
    id INT PRIMARY KEY AUTO_INCREMENT,
    usuario_id INT NOT NULL,
    chave_tentativa VARCHAR(60) NOT NULL,
    versao CHAR(64) NOT NULL,
    acertos INT NOT NULL,
    total INT NOT NULL,
    finalizada_em DATETIME NOT NULL,
    CONSTRAINT fk_tentativa_usuario FOREIGN KEY (usuario_id)
        REFERENCES usuario(id) ON DELETE CASCADE,
    CONSTRAINT tentativa_unica UNIQUE (usuario_id, chave_tentativa),
    CONSTRAINT chk_acertos CHECK (acertos >= 0 AND acertos <= total),
    CONSTRAINT chk_total CHECK (total > 0),
    INDEX historico_usuario (usuario_id, id)
);

CREATE TABLE quiz_resposta (
    tentativa_id INT NOT NULL,
    ordem INT NOT NULL,
    enunciado VARCHAR(500) NOT NULL,
    alternativa_escolhida VARCHAR(500) NOT NULL,
    alternativa_correta VARCHAR(500) NOT NULL,
    acertou TINYINT NOT NULL,
    PRIMARY KEY (tentativa_id, ordem),
    CONSTRAINT fk_resposta_tentativa FOREIGN KEY (tentativa_id)
        REFERENCES quiz_tentativa(id) ON DELETE CASCADE,
    CONSTRAINT chk_acertou CHECK (acertou IN (0, 1)),
    CONSTRAINT chk_ordem CHECK (ordem > 0)
);
