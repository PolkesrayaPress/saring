// RC10: user-confirmed simulation, not a lab result or verified food record.
import {num,required,recipeInsights,diaryRecord} from './core.js';
const finite=value=>{if(!Number.isFinite(value))throw Error('Hasil di luar batas. Periksa takaran, berat dan jumlah porsi.');return value;};
const divide=(value,denominator,multiplier=1)=>value===null||denominator===null?null:finite(value/denominator*multiplier);
const difference=(a,b)=>a===null||b===null?null:a-b;
const percent=(a,b)=>a===null||b===null||a===0?null:finite((a-b)/a*100);
export function calculateRecipe(rows,{portionsBefore,portionsAfter,weightBefore,weightAfter,confirmed}={}){
 if(confirmed!==true)throw Error('Konfirmasi seluruh bahan, sumber, berat bersih dan asumsi perhitungan terlebih dahulu.');
 const pBefore=required(portionsBefore,{positive:true,max:10000});
 const pAfter=num(portionsAfter,{positive:true,max:10000})??pBefore;
 const wBefore=num(weightBefore,{positive:true,max:100000});
 const wAfter=num(weightAfter,{positive:true,max:100000});
 const insight=recipeInsights(rows,pBefore);
 if(insight.summary.perBefore!==null)finite(insight.summary.perBefore);if(insight.percentReduction!==null)finite(insight.percentReduction);
 const summary={...insight.summary,perAfter:divide(insight.summary.after.total,pAfter)};
 const per100Before=divide(summary.before.total,wBefore,100),per100After=divide(summary.after.total,wAfter,100);
 return {...insight,summary,portionsBefore:pBefore,portionsAfter:pAfter,weightBefore:wBefore,weightAfter:wAfter,per100Before,per100After,per100Reduction:difference(per100Before,per100After),portionReduction:difference(summary.perBefore,summary.perAfter),portionPercent:percent(summary.perBefore,summary.perAfter)};
}
export function recipeDraft(result,{name,date,source,demo}={}){
 if(demo!==false||!result||result.summary?.perAfter===null||!Number.isFinite(result.summary?.perAfter)||result.summary.perAfter>1e7||result.summary.perAfter<0||result.summary?.after?.total===null)return null;
 return diaryRecord({name,date,source,sodium_mg:result.summary.perAfter});
}
