const supabase = require("../config/supabase");

class User {


// =========================
// OBTENER TODOS LOS USUARIOS
// =========================

static async obtenerTodos(){

    return await supabase
        .from("usuarios")
        .select("*")
        .order("nombre");

}



// =========================
// OBTENER USUARIO POR ID
// =========================

static async obtenerPorId(id){


    if(!id){

        return {

            data:null,

            error:{
                message:"ID requerido"
            }

        };

    }



    return await supabase

        .from("usuarios")

        .select("*")

        .eq("id",id)

        .single();


}



// =========================
// LOGIN POR NOMBRE
// =========================

static async buscarPorNombre(nombre){


    return await supabase

        .from("usuarios")

        .select("*")

        .ilike(
            "nombre",
            nombre
        )

        .eq(
            "activo",
            true
        )

        .single();


}



// =========================
// CREAR USUARIO
// =========================

static async crear(usuario){


    return await supabase

        .from("usuarios")

        .insert([usuario])

        .select()

        .single();


}



// =========================
// ACTUALIZAR USUARIO
// =========================

static async actualizar(id,usuario){


    return await supabase

        .from("usuarios")

        .update(usuario)

        .eq(
            "id",
            id
        )

        .select()

        .single();


}



// =========================
// REGISTRAR DINERO ENTREGADO
// =========================

static async entregarDinero(id,valor){


    if(!id){

        return {

            data:null,

            error:{
                message:"ID de usuario requerido"
            }

        };

    }



    valor = Number(valor);



    if(!valor || valor <= 0){

        return {

            data:null,

            error:{
                message:"El valor debe ser mayor a cero"
            }

        };

    }





    // =========================
    // OBTENER VENTAS DEL USUARIO
    // =========================


    const {data:usuario,error:errorUsuario}

    = await supabase

    .from("usuarios")

    .select(
        "total_ventas"
    )

    .eq(
        "id",
        id
    )

    .single();





    if(errorUsuario){

        return {

            data:null,

            error:errorUsuario

        };

    }





    // =========================
    // OBTENER ENTREGAS REALIZADAS
    // =========================


    const {data:entregas,error:errorEntregas}

    = await supabase

    .from("entregas_dinero")

    .select(
        "valor"
    )

    .eq(
        "usuario_id",
        id
    );





    if(errorEntregas){

        return {

            data:null,

            error:errorEntregas

        };

    }





    // SUMAR ENTREGAS

    const totalEntregado = entregas.reduce(

        (suma,item)=>{

            return suma + Number(item.valor);

        },

        0

    );






    const totalVentas = Number(
        usuario.total_ventas || 0
    );





    // =========================
    // CALCULAR PENDIENTE
    // =========================


    let pendiente = 
        totalVentas - totalEntregado;



    // Evitar negativos

    if(pendiente < 0){

        pendiente = 0;

    }





    // =========================
    // VALIDAR ENTREGA
    // =========================


    if(valor > pendiente){


        return {

            data:null,

            error:{

                message:

                `No puede entregar más de $${pendiente.toLocaleString("es-CO")}`

            }

        };


    }





    // =========================
    // GUARDAR ENTREGA
    // =========================


    const {data,error}

    = await supabase

    .from("entregas_dinero")

    .insert([

        {

            usuario_id:id,

            valor:valor

        }

    ])

    .select()

    .single();





    if(error){

        return {

            data:null,

            error

        };

    }







    // =========================
    // DEVOLVER USUARIO ACTUALIZADO
    // =========================


    const actualizado =

    await this.obtenerPorId(id);





    return {

        data:actualizado.data,

        error:actualizado.error

    };


}




// =========================
// ELIMINAR USUARIO
// =========================

static async eliminar(id){


    return await supabase

        .from("usuarios")

        .delete()

        .eq(
            "id",
            id
        );


}



}



module.exports = User;