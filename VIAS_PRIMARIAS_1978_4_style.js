var size = 0;
var placement = 'point';
function categories_VIAS_PRIMARIAS_1978_4(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement, textAlign, offsetX, offsetY, overflow, repeat) {
    var valueStr = (value !== null && value !== undefined) ? value.toString() : 'default';
    switch(valueStr) {
        case '1978':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(245,20,251,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 2.508}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case '1985':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(72,223,82,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case '1990':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(233,46,155,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case '2000':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(146,210,56,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case '2008':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(28,134,205,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case '2011':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(186,97,216,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case '2014':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(229,93,81,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case '2018':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(42,29,218,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;
default:
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(47,238,187,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 0.988}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;
    }};

var style_VIAS_PRIMARIAS_1978_4 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("ANIO");
    var labelFont = "10px, sans-serif";
    var labelFill = "#000000";
    var bufferColor = "";
    var bufferWidth = 0;
    var textAlign = 'left';
    var offsetX = 8;
    var offsetY = 3;
    var overflow = false;
    var repeat = 0;
    var placement = 'line';
    if ("" !== null) {
        labelText = String("");
    }
    
    var style = categories_VIAS_PRIMARIAS_1978_4(feature, value, size, resolution, labelText,
                          labelFont, labelFill, bufferColor,
                          bufferWidth, placement, textAlign, offsetX, offsetY, overflow, repeat);

    return style;
};
