import {configureStore} from '@reduxjs/toolkit'
import additemRedux from "../reducer/additem"
import fetchitemRedux from "../reducer/fetchitem"
import updateRedux from "../reducer/update"
import deleteRedux from "../reducer/delete";
import cartRedux from "../reducer/cart"
import searchRedux from "../reducer/search"
import categoryRedux from "../reducer/category"
import signRedux from "../reducer/sign"
import verifyRedux from "../reducer/verify"
import loginRedux from "../reducer/login"
import forgotRedux from "../reducer/login"
import  resetRedux from "../reducer/reset"
import  logoutRedux from "../reducer/logout"
import  fetchuserRedux from "../reducer/fetchuser"
import  updateuserRedux from "../reducer/updateuser"

export const store= configureStore({
    reducer:{
      additem:additemRedux,
      fetchitem:fetchitemRedux,
      updateitem:updateRedux,
      deleteitem:deleteRedux,
      cart:cartRedux,
      search:searchRedux,
      category:categoryRedux,
      auth:signRedux,
      verify:verifyRedux,
      login:loginRedux,
      forgot:forgotRedux,
      reset:resetRedux,
      user:fetchuserRedux,
      logout:logoutRedux,
      updateuser:updateuserRedux


    }
})