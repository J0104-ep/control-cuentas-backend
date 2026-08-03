const supabase = require("../config/supabase");


class Client {


    static async obtenerTodos(){

        return await supabase
        .from("clientes")
        .select("*")
        .order("nombre");

    }



    static async obtenerPorId(id){

        return await supabase
        .from("clientes")
        .select("*")
        .eq("id",id)
        .single();

    }




    static async crear(cliente){

        return await supabase
        .from("clientes")
        .insert({

            nombre:cliente.nombre

        })
        .select()
        .single();

    }





    static async actualizar(id,cliente){

        return await supabase
        .from("clientes")
        .update({

            nombre:cliente.nombre

        })
        .eq("id",id)
        .select()
        .single();

    }





    static async eliminar(id){

        return await supabase
        .from("clientes")
        .delete()
        .eq("id",id);

    }



}


module.exports = Client;