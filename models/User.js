const supabase = require("../config/supabase");


class User {


    // Obtener todos los usuarios
    static async obtenerTodos() {

        return await supabase
            .from("usuarios")
            .select("*")
            .order("nombre");

    }



    // Obtener usuario por ID
    static async obtenerPorId(id) {

        return await supabase
            .from("usuarios")
            .select("*")
            .eq("id", id)
            .single();

    }



    // Buscar usuario por nombre (LOGIN)
    static async buscarPorNombre(nombre) {

        return await supabase
            .from("usuarios")
            .select("*")
            .ilike("nombre", nombre)
            .eq("activo", true)
            .single();

    }



    // Crear usuario (jefe o trabajador)
    static async crear(usuario) {

        return await supabase
            .from("usuarios")
            .insert([
                usuario
            ])
            .select()
            .single();

    }



    // Actualizar datos del usuario
    static async actualizar(id, usuario) {

        return await supabase
            .from("usuarios")
            .update(usuario)
            .eq("id", id)
            .select()
            .single();

    }



    // Eliminar usuario
    static async eliminar(id) {

        return await supabase
            .from("usuarios")
            .delete()
            .eq("id", id);

    }



    // Sumar venta al trabajador
    static async sumarVenta(id, valor) {


        const { data:user } = await this.obtenerPorId(id);


        if(!user){
            return {
                error:"Usuario no encontrado"
            };
        }



        const nuevoTotal =
            Number(user.total_ventas || 0)
            +
            Number(valor);



        const nuevoSaldo =
            nuevoTotal
            -
            Number(user.dinero_entregado || 0);



        return await supabase
            .from("usuarios")
            .update({

                total_ventas:nuevoTotal,

                saldo_pendiente:nuevoSaldo

            })
            .eq("id",id)
            .select()
            .single();


    }





    // Registrar dinero entregado al jefe
    static async entregarDinero(id, valor) {


        const { data:user } = await this.obtenerPorId(id);



        if(!user){

            return {
                error:"Usuario no encontrado"
            };

        }



        const nuevoEntregado =

            Number(user.dinero_entregado || 0)
            +
            Number(valor);



        const nuevoSaldo =

            Number(user.total_ventas || 0)
            -
            nuevoEntregado;



        return await supabase
            .from("usuarios")
            .update({

                dinero_entregado:nuevoEntregado,

                saldo_pendiente:nuevoSaldo

            })
            .eq("id",id)
            .select()
            .single();



    }



}


module.exports = User;