const supabase = require("../config/supabase");

class Client {


    // =========================
    // OBTENER TODOS LOS CLIENTES
    // =========================

    static async obtenerTodos(){

        return await supabase
        .from("clientes")
        .select("*")
        .order("nombre");

    }



    // =========================
    // OBTENER POR ID
    // =========================

    static async obtenerPorId(id){

        return await supabase
        .from("clientes")
        .select("*")
        .eq("id",id)
        .single();

    }




    // =========================
    // CREAR CLIENTE
    // =========================

    static async crear(cliente){

        return await supabase
        .from("clientes")
        .insert({

            nombre: cliente.nombre,

            dia: cliente.dia

        })
        .select()
        .single();

    }





    // =========================
    // ACTUALIZAR CLIENTE
    // =========================

    static async actualizar(id,cliente){

        return await supabase
        .from("clientes")
        .update({

            nombre: cliente.nombre,

            dia: cliente.dia

        })
        .eq("id",id)
        .select()
        .single();

    }





    // =========================
    // ELIMINAR CLIENTE
    // =========================

    static async eliminar(id){

        return await supabase
        .from("clientes")
        .delete()
        .eq("id",id);

    }


}


module.exports = Client;