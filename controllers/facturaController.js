const supabase = require("../config/supabase");
const subirImagenFactura = require("../config/storage");




// =====================================
// FECHA COLOMBIA
// =====================================

const obtenerFechaColombia = () => {

    return new Date()
    .toLocaleDateString(
        "en-CA",
        {
            timeZone:"America/Bogota"
        }
    );

};






// ===============================
// Obtener todas las facturas
// ===============================

const obtenerTodas = async(req,res)=>{

    try{


        const {
            usuario_id,
            rol
        } = req.query;



        let consulta = supabase

        .from("facturas")

        .select(`
            *,
            clientes(nombre),
            usuarios(nombre)
        `)

        .order(
            "created_at",
            {
                ascending:false
            }
        );






        // Trabajador solo sus facturas

        if(
            rol==="trabajador" &&
            usuario_id
        ){

            consulta =
            consulta.eq(
                "usuario_id",
                usuario_id
            );

        }






        const {
            data,
            error
        } = await consulta;



        if(error)
            throw error;




        res.json(data);



    }catch(error){


        console.error(error);


        res.status(500).json({

            mensaje:error.message

        });


    }


};









// ===============================
// Obtener factura por ID
// ===============================

const obtenerPorId = async(req,res)=>{


    try{


        const {
            data,
            error
        }=await supabase

        .from("facturas")

        .select(`

            *,
            clientes(nombre),
            usuarios(nombre)

        `)

        .eq(
            "id",
            req.params.id
        )

        .single();



        if(error)
            throw error;



        res.json(data);



    }catch(error){


        res.status(500).json({

            mensaje:error.message

        });


    }


};









// ===============================
// Crear factura
// ===============================

const crear = async(req,res)=>{


    try{


        const {

            cliente_id,

            usuario_id,

            valor,

            fecha,

            hora

        }=req.body;





        if(
            !cliente_id ||
            !usuario_id ||
            !valor
        ){

            return res.status(400).json({

                mensaje:"Faltan datos obligatorios"

            });

        }








        let foto_url=null;



        if(req.file){


            foto_url =
            await subirImagenFactura(
                req.file
            );


        }








        const {

            data,

            error

        }=await supabase

        .from("facturas")

        .insert([{


            cliente_id,

            usuario_id,

            valor:Number(valor),

            foto_url,

            fecha:
            fecha ||
            obtenerFechaColombia(),


            hora:
            hora ||
            new Date()
            .toLocaleTimeString(
                "en-GB",
                {
                    timeZone:
                    "America/Bogota"
                }
            )


        }])


        .select(`

            *,
            clientes(nombre),
            usuarios(nombre)

        `)

        .single();







        if(error)
            throw error;






        res.status(201).json({

            mensaje:
            "Factura creada correctamente",

            factura:data

        });





    }catch(error){


        console.error(
            "Error creando factura",
            error
        );


        res.status(500).json({

            mensaje:error.message

        });


    }


};











// ===============================
// Actualizar factura
// ===============================

const actualizar = async(req,res)=>{


    try{


        const {
            rol
        }=req.body;



        if(rol!=="jefe"){


            return res.status(403).json({

                mensaje:
                "No tienes permiso"

            });

        }






        const {

            cliente_id,

            valor,

            fecha,

            hora

        }=req.body;






        const {

            data,

            error

        }=await supabase

        .from("facturas")

        .update({

            cliente_id,

            valor:Number(valor),

            fecha,

            hora


        })

        .eq(
            "id",
            req.params.id
        )

        .select()

        .single();





        if(error)
            throw error;



        res.json(data);




    }catch(error){


        res.status(500).json({

            mensaje:error.message

        });


    }


};











// ===============================
// Eliminar factura
// ===============================

const eliminar = async(req,res)=>{


    try{


        const {
            rol
        }=req.query;




        if(rol!=="jefe"){


            return res.status(403).json({

                mensaje:
                "No tienes permiso para eliminar"

            });


        }





        const {

            error

        }=await supabase

        .from("facturas")

        .delete()

        .eq(
            "id",
            req.params.id
        );




        if(error)
            throw error;




        res.json({

            mensaje:
            "Factura eliminada correctamente"

        });



    }catch(error){


        res.status(500).json({

            mensaje:error.message

        });


    }


};







module.exports={

    obtenerTodas,

    obtenerPorId,

    crear,

    actualizar,

    eliminar

};