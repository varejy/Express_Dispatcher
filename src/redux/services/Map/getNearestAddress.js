// import request from "superagent";
// import setTips from "../../actions/Map/setTips";
// import { baseHost } from "../domain/domain";
// import { store } from "../../store";

// export default function getNearestAddress(props) {
//     const { globalLang } = store.getState().sessionReducer;
//     return (dispatch) =>
//         base(
//             request.post(`${baseHost}/map/getNearestAddress`).send({
//                 street: props.name.value,
//                 houseNumber: props.local.value.trim(),
//                 lang: globalLang,
//                 additionalParams: {
//                     near: props.city.settlementID,
//                 }
//             })
//         )
//             .then((payload) => {
//                 dispatch(setTips({
//                     tips: [{ id: payload.data.id, number: payload.data.object.language.houseNumber }],
//                     index: props.index,
//                     type: props.type,
//                     field: props.field,
//                 }));
//                 return payload.data;
//             })
//             .catch((error) => {
//                 console.log(error);
//             });
// }
