function solution(participant, completion) {
    const dic = new Map()
    
    for (const p of participant){
        dic.set(p, (dic.get(p) ?? 0) + 1)
    }
    
    for (const c of completion){
        dic.set(c, (dic.get(c) - 1))
    }
    
    for (const [name, value] of dic){
        if (value > 0) return name
    }
}


