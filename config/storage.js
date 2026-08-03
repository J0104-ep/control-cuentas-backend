const supabase = require("./supabase");


const subirImagenFactura = async (archivo) => {


    const nombreArchivo =
        `factura-${Date.now()}-${archivo.originalname}`;



    const { error } = await supabase
        .storage
        .from("facturas")
        .upload(
            nombreArchivo,
            archivo.buffer,
            {
                contentType: archivo.mimetype
            }
        );



    if(error){

        throw error;

    }



    const respuesta =
        supabase
        .storage
        .from("facturas")
        .getPublicUrl(nombreArchivo);



    return respuesta.data.publicUrl;


};



module.exports = subirImagenFactura;