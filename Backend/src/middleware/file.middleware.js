import multer from 'multer'

const upload  = multer({
          storage: multer.memoryStorage(),
          limits:{
                   filesize :  3*1024*1024
          }
})

export default upload;