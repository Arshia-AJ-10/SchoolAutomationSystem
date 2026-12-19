"use strict";
document.addEventListener("DOMContentLoaded",()=>{
 const form=document.getElementById("profileForm"),fields=[...form.querySelectorAll("input[name],select[name],textarea[name]")],edit=document.getElementById("editProfile"),actions=document.getElementById("formActions"),cancel=document.getElementById("cancelEdit"),key="teacher-profile-data",toast=document.querySelector("#toastMessage .toast-text");
 const defaults=Object.fromEntries(fields.map(f=>[f.name,f.value]));
 const show=message=>{if(!toast)return;toast.textContent=message;const box=document.getElementById("toastMessage");box.classList.add("show");setTimeout(()=>box.classList.remove("show"),2500)};
 const apply=data=>{fields.forEach(f=>{if(data&&Object.hasOwn(data,f.name))f.value=data[f.name]});document.getElementById("displayName").textContent=form.elements.name.value;document.getElementById("displayJob").textContent=form.elements.subject.value+" · "+form.elements.job.value};
 try{apply(JSON.parse(localStorage.getItem(key))||defaults)}catch(e){apply(defaults)}
 const editing=on=>{fields.forEach(f=>f.disabled=!on);actions.hidden=!on;edit.hidden=on};
 edit.addEventListener("click",()=>editing(true));
 cancel.addEventListener("click",()=>{try{apply(JSON.parse(localStorage.getItem(key))||defaults)}catch(e){apply(defaults)}editing(false)});
 form.addEventListener("submit",e=>{e.preventDefault();const data=Object.fromEntries(fields.map(f=>[f.name,f.value.trim()]));if(!data.name){show("نام و نام خانوادگی الزامی است.");form.elements.name.focus();return}try{localStorage.setItem(key,JSON.stringify(data));apply(data);editing(false);show("اطلاعات پروفایل ذخیره شد.")}catch(err){show("ذخیره اطلاعات امکان‌پذیر نیست.")}});
});