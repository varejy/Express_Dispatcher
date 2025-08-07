// import setCoordinates from "../../actions/Map/setCoordinates";
// import setTips from "../../actions/Map/setTips";
// import { store } from "../../store";

// export default function getPointByName({ query, searchType, type, index, field }) {
//   const { activeSearchTypes } = store.getState().initialReducer;
//   const { globalLang } = store.getState().sessionReducer;
//   const { searchRadius } = store.getState().mapSettingsReducer;
//   const body = searchType === "settlements" ? {
//     searchText: query.value,
//     searchType,
//     lang: globalLang,
//     additionalParams: {
//       country: "Украина"
//     }
//   } : searchType === "streets" ? {
//         searchText: query.value,
//         lang: globalLang,
//         searchType: activeSearchTypes[0] !== "any" ? activeSearchTypes : "any",
//         additionalParams: {
//             geoCentroid: query.addition.centroid,
//             near: query.addition.settlementID,
//             radius: searchRadius ? +searchRadius : 10000
//         }
//     } : {
//           searchText: query.addition,
//           lang: globalLang,
//           searchType: "address"
//       };
//   return (dispatch) =>
//   base(
//       request.post(`${baseHost}/map/findInterestsByName`).send(body)
//     )
//       .then((payload) => {
//         searchType === "address"
//         ? dispatch(setCoordinates({ coordinates: payload.data.point, type, index, field }))
//         : dispatch(setTips({ tips: payload.data, type, index, field }));
//         return payload.data;
//       })
//       .catch((error) => {
//         console.log(error);
//       });
// }
