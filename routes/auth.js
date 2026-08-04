const express = require("express");
const router = express.Router();

const supabase = require("../config/supabase");



// =====================================
// LOGIN GENERAL DE USUARIOS
// Todos tienen los mismos permisos
// =====================================

router.post("/login", async (req,res)=>{


    try{


        const {nombre}=req.body;



        if(!nombre || nombre.trim()===""){


            return res.status(400).json({

                mensaje:"Debe ingresar un nombre"

            });


        }






        const {data,error}=await supabase


        .from("usuarios")


        .select("*")


        .ilike(
            "nombre",
            `%${nombre.trim()}%`
        )


        .eq(
            "activo",
            true
        )


        .single();







        if(error || !data){


            return res.status(404).json({

                mensaje:"Usuario no encontrado"

            });


        }







        // ==============================
        // ACTUALIZAR ÚLTIMA SESIÓN
        // ==============================


        const hoy = new Date()

        .toLocaleDateString(
            "en-CA",
            {
                timeZone:"America/Bogota"
            }
        );






        if(data.ultima_sesion !== hoy){



            const {error:updateError}=await supabase


            .from("usuarios")


            .update({

                ultima_sesion:hoy

            })


            .eq(
                "id",
                data.id
            );






            if(updateError){

                throw updateError;

            }


        }








        res.json({


            mensaje:"Inicio correcto",


            usuario:data



        });








    }catch(error){



        console.error(
            "Error login:",
            error
        );



        res.status(500).json({

            mensaje:"Error en login",

            error:error.message

        });



    }



});





module.exports = router;