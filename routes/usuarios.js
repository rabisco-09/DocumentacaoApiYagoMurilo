import express from "express";

const router = express.Router

let USUARIOSSESI =[
    {id: 1, nome: "ney", email:"ney@gmail.com"},
     {id: 2, nome: "bisco", email:"rabisco@gmail.com"},
      {id: 3, nome: "rios", email:"rr@gmail.com"},
];
/**
 * @swagger
 * /usuarios:
 * get:
 *      summary: lista todos os usuarios
 *      tags: [usuarios]
 *      response:
 *          200:
 *              description: lista de usuario retornada com sucesso
 */
router.get("/", (req,res)=>{
    res.status(200).json(USUARIOSSESI)
})


/**
 * @swagger
 * /usuarios:
 * post:
 *      summary: cadastrar um novo usuario
 *      tags: [usuarios]
 *      response:
 *          201:
 *              description: usuario cadastrado com sucesso
 *      requestBody:
 *          require: true
 *          content:
 *              application/json:
 *                  schema:
 *                  type:object
 *                  properties:
 *                      nome:
 *                          type:string
 *                      email:
 *                          type:string
 */
router.post("/", (req,res)=>{
    const {nome, email}= req.body;

    const novoUsuario={
        id : USUARIOSSESI.length + 1,
        nome,
        email
    };
    USUARIOSSESI.push(novoUsuario);
    res.status(201).json(novoUsuario);
})



export default router;