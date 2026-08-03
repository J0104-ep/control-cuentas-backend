const supabase = require("../config/supabase");



// =====================================
// OBTENER TODOS LOS TRABAJADORES
// =====================================

exports.obtenerTodos = async (req,res)=>{

    try{


        const {data,error}=await supabase

        .from("usuarios")

        .select(`
            id,
            nombre,
            activo,
            total_ventas,
            dinero_entregado,
            saldo_pendiente
        `)

        .eq(
            "rol",
            "trabajador"
        )

        .order(
            "nombre",
            {
                ascending:true
            }
        );



        if(error)
            throw error;



        res.json(data);



    }catch(error){


        console.error(
            "Error obteniendo trabajadores:",
            error
        );


        res.status(500).json({

            mensaje:error.message

        });


    }

};








// =====================================
// OBTENER TRABAJADOR POR ID
// =====================================

exports.obtenerPorId = async(req,res)=>{


    try{


        const {id}=req.params;



        const {data,error}=await supabase

        .from("usuarios")

        .select(`
            id,
            nombre,
            activo,
            total_ventas,
            dinero_entregado,
            saldo_pendiente
        `)

        .eq(
            "id",
            id
        )

        .eq(
            "rol",
            "trabajador"
        )

        .single();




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









// =====================================
// CREAR TRABAJADOR
// =====================================

exports.crear = async(req,res)=>{


    try{


        const {
            nombre
        }=req.body;




        if(!nombre){


            return res.status(400).json({

                mensaje:"El nombre es obligatorio"

            });


        }






        // Crear registro trabajador

        const {data:trabajador,error:errorTrabajador}=

        await supabase

        .from("trabajadores")

        .insert([{

            nombre,

            estado:"Activo"

        }])

        .select()

        .single();





        if(errorTrabajador)
            throw errorTrabajador;








        // Crear usuario

        const {data:usuario,error:errorUsuario}=

        await supabase

        .from("usuarios")

        .insert([{

            nombre,

            rol:"trabajador",

            activo:true,

            total_ventas:0,

            dinero_entregado:0,

            saldo_pendiente:0


        }])

        .select()

        .single();





        if(errorUsuario)
            throw errorUsuario;






        res.json({

            mensaje:
            "Trabajador creado correctamente",

            trabajador,

            usuario

        });






    }catch(error){


        console.error(
            "Error creando trabajador:",
            error
        );


        res.status(500).json({

            mensaje:error.message

        });



    }


};









// =====================================
// ACTUALIZAR TRABAJADOR
// =====================================

exports.actualizar = async(req,res)=>{


    try{


        const {id}=req.params;


        const {
            nombre
        }=req.body;






        const {data,error}=await supabase

        .from("usuarios")

        .update({

            nombre

        })

        .eq(
            "id",
            id
        )

        .select()

        .single();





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









// =====================================
// REGISTRAR ENTREGA DE DINERO
// =====================================

exports.registrarEntrega = async(req,res)=>{


    try{


        const {id}=req.params;


        const {
            valor
        }=req.body;




        if(!valor){


            return res.status(400).json({

                mensaje:"Debe ingresar un valor"

            });


        }







        // Buscar trabajador

        const {data:trabajador,error:errorBuscar}=

        await supabase

        .from("usuarios")

        .select(`
            total_ventas,
            dinero_entregado
        `)

        .eq(
            "id",
            id
        )

        .single();






        if(errorBuscar)
            throw errorBuscar;








        const nuevoEntregado =

        Number(
            trabajador.dinero_entregado || 0
        )
        +
        Number(valor);






        const nuevoPendiente =

        Number(
            trabajador.total_ventas || 0
        )
        -
        nuevoEntregado;









        // Actualizar usuario


        await supabase

        .from("usuarios")

        .update({

            dinero_entregado:
            nuevoEntregado,


            saldo_pendiente:
            nuevoPendiente

        })

        .eq(
            "id",
            id
        );








        // Guardar historial


        await supabase

        .from("entregas_dinero")

        .insert([{

            usuario_id:id,

            valor:Number(valor)


        }]);









        res.json({

            mensaje:
            "Entrega registrada correctamente",

            dinero_entregado:
            nuevoEntregado,

            saldo_pendiente:
            nuevoPendiente


        });






    }catch(error){


        console.error(error);


        res.status(500).json({

            mensaje:error.message

        });


    }


};










// =====================================
// ELIMINAR TRABAJADOR
// =====================================

exports.eliminar = async(req,res)=>{


    try{


        const {id}=req.params;



        await supabase

        .from("usuarios")

        .delete()

        .eq(
            "id",
            id
        );





        res.json({

            mensaje:
            "Trabajador eliminado correctamente"

        });





    }catch(error){


        console.error(error);


        res.status(500).json({

            mensaje:error.message

        });



    }


};