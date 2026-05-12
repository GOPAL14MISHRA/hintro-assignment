export const formatDuration=(seconds)=>{
    if(!seconds) return "0";
    const mins=Math.floor(seconds/60);
    const secs=seconds%60;
     return `${mins}m ${secs}s`;
}
export const getLastSession=(arr)=>{
    if(!arr || arr.length===0)return "-";
    const lastDate=new Date(arr[0]);
    const now=new Date();

    const diff=Math.floor((now-lastDate)/(1000*60*60*24));
    return `${diff} days ago`;
}