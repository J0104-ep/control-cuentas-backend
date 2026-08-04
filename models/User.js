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

    static async entregarDinero(id,valor){



        const {

            data:user,

            error

        } = await this.obtenerPorId(id);






        if(error || !user){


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










        const respuesta = await supabase

            .from("usuarios")

            .update({

                dinero_entregado:nuevoEntregado,

                saldo_pendiente:nuevoSaldo

            })

            .eq(
                "id",
                id
            )

            .select()

            .single();








        if(respuesta.error){


            return respuesta;


        }









        await supabase

            .from("entregas_dinero")

            .insert([{


                usuario_id:id,


                valor:Number(valor)



            }]);







        return respuesta;



    }




}



module.exports = User;