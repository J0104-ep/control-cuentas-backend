const supabase = require("../config/supabase");


class User {


    // =========================
    // OBTENER TODOS LOS USUARIOS
    // =========================

    static async obtenerTodos() {

        return await supabase

            .from("usuarios")

            .select("*")

            .order("nombre");

    }





    // =========================
    // OBTENER USUARIO POR ID
    // =========================

    static async obtenerPorId(id) {


        if (!id) {

            return {

                data: null,

                error: {

                    message: "ID requerido"

                }

            };

        }



        return await supabase

            .from("usuarios")

            .select("*")

            .eq("id", id)

            .single();


    }





    // =========================
    // LOGIN POR NOMBRE
    // =========================

    static async buscarPorNombre(nombre) {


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

    static async crear(usuario) {


        return await supabase

            .from("usuarios")

            .insert([usuario])

            .select()

            .single();


    }





    // =========================
    // ACTUALIZAR USUARIO
    // =========================

    static async actualizar(id, usuario) {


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
    // ELIMINAR USUARIO
    // =========================

    static async eliminar(id) {


        return await supabase

            .from("usuarios")

            .delete()

            .eq(
                "id",
                id
            );


    }





    // =========================
    // REGISTRAR DINERO ENTREGADO
    // =========================

    static async entregarDinero(id, valor) {


        if (!id) {


            return {


                data: null,

                error: {

                    message: "ID de usuario requerido"

                }


            };


        }





        if (!valor || Number(valor) <= 0) {


            return {


                data: null,

                error: {

                    message: "El valor debe ser mayor a cero"

                }


            };


        }





        // Guardar entrega
        // El trigger de Supabase actualizará
        // dinero_entregado y saldo_pendiente


        const { data, error } = await supabase

            .from("entregas_dinero")

            .insert([

                {

                    usuario_id: id,

                    valor: Number(valor)

                }

            ])

            .select()

            .single();





        if (error) {


            return {


                data: null,

                error


            };


        }





        // Obtener usuario actualizado

        const usuarioActualizado = await this.obtenerPorId(id);




        return {


            data: usuarioActualizado.data,

            error: usuarioActualizado.error


        };



    }





}



module.exports = User;