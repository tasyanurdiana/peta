var size = 0;
var placement = 'point';

function categories_batas_wilayah_18(
    feature, value, size, resolution, labelText,
    labelFont, labelFill, bufferColor, bufferWidth,
    placement, textAlign, offsetX, offsetY, overflow, repeat
) {
    var valueStr = (value !== null && value !== undefined)
        ? value.toString()
        : 'default';

    switch (valueStr) {

        case 'Bancarkembar':
            return [new ol.style.Style({
                stroke: new ol.style.Stroke({
                    color: 'rgba(35,35,35,1.0)',
                    lineDash: null,
                    lineCap: 'butt',
                    lineJoin: 'miter',
                    width: 0.988
                }),
                fill: new ol.style.Fill({
                    color: 'rgba(205,47,181,1.0)'
                }),
                text: createTextStyle(
                    feature, resolution, labelText, labelFont,
                    labelFill, placement, bufferColor,
                    bufferWidth, textAlign, offsetX, offsetY,
                    overflow, repeat
                )
            })];

        case 'Sumampir':
            return [new ol.style.Style({
                stroke: new ol.style.Stroke({
                    color: 'rgba(35,35,35,1.0)',
                    lineDash: null,
                    lineCap: 'butt',
                    lineJoin: 'miter',
                    width: 0.988
                }),
                fill: new ol.style.Fill({
                    color: 'rgba(189,202,114,1.0)'
                }),
                text: createTextStyle(
                    feature, resolution, labelText, labelFont,
                    labelFill, placement, bufferColor,
                    bufferWidth, textAlign, offsetX, offsetY,
                    overflow, repeat
                )
            })];

        default:
            return [new ol.style.Style({
                stroke: new ol.style.Stroke({
                    color: 'rgba(35,35,35,1.0)',
                    lineDash: null,
                    lineCap: 'butt',
                    lineJoin: 'miter',
                    width: 0.988
                }),
                fill: new ol.style.Fill({
                    color: 'rgba(143,225,239,1.0)'
                }),
                text: createTextStyle(
                    feature, resolution, labelText, labelFont,
                    labelFill, placement, bufferColor,
                    bufferWidth, textAlign, offsetX, offsetY,
                    overflow, repeat
                )
            })];
    }
}


var style_batas_wilayah_18 = function(feature, resolution) {

    var context = {
        feature: feature,
        variables: {}
    };

    var labelText = "";

    // Mengambil nilai field id dari data fitur
    var idValue = feature.get("id");

    // Menentukan kategori berdasarkan nilai id
    var value = (String(idValue) === "1")
        ? "Bancarkembar"
        : (String(idValue) === "2")
            ? "Sumampir"
            : null;

    var labelFont = "26.0px \'Open Sans Condensed ExtraBold\', sans-serif";
    var labelFill = "#323232";
    var bufferColor = "";
    var bufferWidth = 0;
    var textAlign = 'left';
    var offsetX = 8;
    var offsetY = 3;
    var overflow = false;
    var repeat = 0;
    var placement = 'point';

    if (exp_label_batas_wilayah_18_eval_expression(context) !== null) {
        labelText = String(
            exp_label_batas_wilayah_18_eval_expression(context)
        );
    }

    var style = categories_batas_wilayah_18(
        feature, value, size, resolution, labelText,
        labelFont, labelFill, bufferColor,
        bufferWidth, placement, textAlign,
        offsetX, offsetY, overflow, repeat
    );

    return style;
};