// console.log("ON BLUR:", pointIndex, fieldName);
// const currentPoint = points.start[pointIndex];
// const currentField = currentPoint[fieldName];
// if (!currentField.localTips?.length) {
//   return;
// }
// const [firstTip] = filterTips(currentField.localTips, event.target.value);
// if (!firstTip) return;
// const firstTipObject = firstTip.object.language.ru;
// const setCurrentFieldData = (data, field = fieldName) =>
//   dispatch(
//     setFieldData({
//       index: pointIndex,
//       fieldName: field,
//       data,
//     })
//   );

// switch (fieldName) {
//   case "city": {
//     setCurrentFieldData({
//       ...currentField,
//       value: stringifyGeoObjectUtil(fieldName, firstTipObject),
//       addition: firstTip.id,
//     });
//     dispatch(
//       setCoordinates({
//         coordinates: firstTip.point,
//         index: pointIndex,
//       })
//     );
//     break;
//   }
//   case "name": {
//     setCurrentFieldData({
//       ...currentField,
//       value: stringifyGeoObjectUtil(fieldName, firstTipObject, {
//         city: currentPoint.city.value,
//       }),
//       addition: firstTipObject.houseNumbers,
//     });
//     const house = firstTipObject.houseNumbers[0];
//     if (!house) {
//       dispatch(
//         setCoordinates({
//           coordinates: firstTip.point,
//           index: pointIndex,
//         })
//       );
//     } else {
//       setCurrentFieldData(
//         {
//           ...currentPoint.local,
//           value: house.number,
//           addition: house.id,
//         },
//         "local"
//       );
//       dispatch(
//         getPointByName({
//           query: {
//             addition: house.id,
//           },
//           searchType: currentPoint.local.searchType,
//           type: "start",
//           index: pointIndex,
//           field: "local",
//         })
//       ).then((result) => {
//         points.start.length > 1 &&
//           dispatch(
//             getTrack([
//               ...points.start.map((item, i) => {
//                 if (i === pointIndex) {
//                   return result.point;
//                 }
//                 return item.coordinates;
//               }),
//             ])
//           );
//       });
//     }
//     break;
//   }
//   case "local": {
//     break;
//   }
//   default: {
//     break;
//   }
// }
// dispatch(
//   setTips({
//     tips: [],
//     index: -1,
//     type: "",
//     field: "",
//   })
// );
