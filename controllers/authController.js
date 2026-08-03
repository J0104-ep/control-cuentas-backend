const supabase = require("../config/supabase");


// =====================================
// LOGIN POR NOMBRE
// =====================================

exports.login = async (req,res)=>{


    try{


        const {nombre} = req.body;



        if(!nombre){

            return res.status(400).json({

                mensaje:"El nombre es obligatorio"

            });

        }






        // Buscar usuario

        const {data:usuario,error}=await supabase

        .from("usuarios")

        .select("*")

        .eq(
            "nombre",
            nombre
        )

        .single();





        if(error || !usuario){


            return res.status(404).json({

                mensaje:"Usuario no encontrado"

            });


        }






        if(!usuario.activo){


            return res.status(401).json({

                mensaje:"Usuario inactivo"

            });


        }








        // Fecha actual

        const hoy = new Date()
        .toISOString()
        .split("T")[0];








        // Actualizar última sesión

        await supabase

        .from("usuarios")

        .update({

            ultima_sesion:hoy

        })

        .eq(
            "id",
            usuario.id
        );








        res.json({


            mensaje:
            "Inicio correcto",



            usuario:{


                id:usuario.id,

                nombre:usuario.nombre,

                rol:usuario.rol,

                ultima_sesion:hoy


            }



        });







    }catch(error){



        console.error(
            "Error login:",
            error
        );



        res.status(500).json({

            mensaje:error.message

        });


    }


};