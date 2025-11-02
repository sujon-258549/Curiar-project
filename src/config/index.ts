
import dotenv from 'dotenv'
import path = require('path')


dotenv.config({ path: path.join(process.cwd() , '.env') })


export default{
    port : process.env.PORT,
}