const outfitList = document.getElementById('outfitList');
const likeBtn = document.getElementById('likeBtn');
const dislikeBtn = document.getElementById('dislikeBtn');
const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const snapBtn = document.getElementById('snapBtn');
const uploadImg = document.getElementById('uploadImg');
const aiImage = document.getElementById('aiImage');
const aiStyles = document.getElementById('aiStyles');
const tryAnother = document.getElementById('tryAnother');

// ستايلات أساسية
const outfits = [
  { name:"ستايل صيفي", img:"assets/summer.png"},
  { name:"ستايل شتوي", img:"assets/winter.png"},
  { name:"ستايل رسمي", img:"assets/formal.png"},
  { name:"ستايل رياضي", img:"assets/sport.png"}
];

function showOutfits(){
  outfitList.innerHTML='';
  outfits.forEach(o=>{
    const card=document.createElement('div');
    card.className='outfitCard';
    card.innerHTML=`<img src="${o.img}" width="100"><p>${o.name}</p>`;
    outfitList.appendChild(card);
  });
}

showOutfits();

// Like / Dislike
likeBtn.addEventListener('click',()=>alert("شكراً! 🤩 سأتعلم من اختيارك."));
dislikeBtn.addEventListener('click',()=>alert("حسناً 😅 سأقترح خيارات أفضل."));

// الطقس
document.getElementById('getWeather').addEventListener('click',()=>{
  const city=document.getElementById('cityInput').value;
  alert(`الذكاء الاصطناعي يقترح ستايلات مناسبة لمدينة ${city}`);
});

// الكاميرا
navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}})
.then(stream=>{video.srcObject=stream;})
.catch(err=>alert("لم يتم تفعيل الكاميرا: "+err));

snapBtn.addEventListener('click',()=>{
  const ctx=canvas.getContext('2d');
  ctx.drawImage(video,0,0,canvas.width,canvas.height);
  removeBg(ctx);
  generateAIOutfit(canvas.toDataURL('image/png'));
});

// رفع الصورة
uploadImg.addEventListener('change',(e)=>{
  const ctx=canvas.getContext('2d');
  const img=new Image();
  img.onload=()=>{ctx.drawImage(img,0,0,canvas.width,canvas.height); removeBg(ctx); generateAIOutfit(canvas.toDataURL('image/png'));};
  img.src=URL.createObjectURL(e.target.files[0]);
});

// إزالة الخلفية
function removeBg(ctx){
  const data=ctx.getImageData(0,0,canvas.width,canvas.height).data;
  const imageData=ctx.getImageData(0,0,canvas.width,canvas.height);
  for(let i=0;i<data.length;i+=4){if(data[i]>200&&data[i+1]>200&&data[i+2]>200)data[i+3]=0;}
  ctx.putImageData(imageData,0,0);
}

// توليد صورة AI واقعية للستايل
async function generateAIOutfit(base64Image){
  try{
    const response=await fetch("https://api.openai.com/v1/images/generations",{
      method:"POST",
      headers:{
        "Content-Type":"application/json",
        "Authorization":"Bearer YOUR_OPENAI_API_KEY"
      },
      body:JSON.stringify({
        model:"gpt-image-1",
        prompt:"اقترح ستايل عصري على أساس هذه الصورة مع ألوان متناسقة وملابس كاملة",
        image:base64Image,
        size:"512x512"
      })
    });
    const data=await response.json();
    aiImage.src=data.data[0].url;
    aiStyles.innerHTML="<p>ستايل AI: عصري، ألوان متناسقة، ملابس كاملة جاهزة</p>";
  }catch(err){alert("حدث خطأ في توليد الصورة: "+err);}
}

// تجربة ستايل آخر
tryAnother.addEventListener('click',()=>alert("الذكاء الاصطناعي يقترح ستايل جديد!"));