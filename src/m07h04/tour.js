export default async function({jump,bounds,snap}){for(const t of [85,92,122,135,150]){await jump(t);await bounds();await snap("beweis"+t);}}
