//importa a biblioteca
//ela serve para ler os comentarios 
import express from "express";
import { version } from "react";

const opitions = {
    definition: {
        //defini a versao da especificacao OPENAPI usada pelo swagger
        //OPENAPI e o padrao usado para documentar APIs
        openapi: "3.0.0",

        info:{
            title: "API em NODEJS com express",
            //versao API
            version: "1.0.0",
            //pequena descricao
            desccribe:"documentacao de API com SAWGGER"
        },
        servers: [
            {
                //URL base da API
                url: "http://localhost:5000"
            }
        ]
        },
        apis:("./server.js")
};