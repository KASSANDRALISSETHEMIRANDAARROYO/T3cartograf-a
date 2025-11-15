var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_provincia_junn_1 = new ol.format.GeoJSON();
var features_provincia_junn_1 = format_provincia_junn_1.readFeatures(json_provincia_junn_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_provincia_junn_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_provincia_junn_1.addFeatures(features_provincia_junn_1);
var lyr_provincia_junn_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_provincia_junn_1, 
                style: style_provincia_junn_1,
                popuplayertitle: 'provincia_junín',
                interactive: true,
    title: 'provincia_junín<br />\
    <img src="styles/legend/provincia_junn_1_0.png" /> CHANCHAMAYO<br />\
    <img src="styles/legend/provincia_junn_1_1.png" /> CHUPACA<br />\
    <img src="styles/legend/provincia_junn_1_2.png" /> CONCEPCION<br />\
    <img src="styles/legend/provincia_junn_1_3.png" /> HUANCAYO<br />\
    <img src="styles/legend/provincia_junn_1_4.png" /> JAUJA<br />\
    <img src="styles/legend/provincia_junn_1_5.png" /> JUNIN<br />\
    <img src="styles/legend/provincia_junn_1_6.png" /> SATIPO<br />\
    <img src="styles/legend/provincia_junn_1_7.png" /> TARMA<br />\
    <img src="styles/legend/provincia_junn_1_8.png" /> YAULI<br />' });
var format_rios_quebradas_junn_2 = new ol.format.GeoJSON();
var features_rios_quebradas_junn_2 = format_rios_quebradas_junn_2.readFeatures(json_rios_quebradas_junn_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_rios_quebradas_junn_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rios_quebradas_junn_2.addFeatures(features_rios_quebradas_junn_2);
var lyr_rios_quebradas_junn_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rios_quebradas_junn_2, 
                style: style_rios_quebradas_junn_2,
                popuplayertitle: 'rios_quebradas_junín',
                interactive: true,
    title: 'rios_quebradas_junín<br />\
    <img src="styles/legend/rios_quebradas_junn_2_0.png" /> Río Principal<br />\
    <img src="styles/legend/rios_quebradas_junn_2_1.png" /> Río Secundario<br />' });
var format_rvd_eje_junn_3 = new ol.format.GeoJSON();
var features_rvd_eje_junn_3 = format_rvd_eje_junn_3.readFeatures(json_rvd_eje_junn_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_rvd_eje_junn_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rvd_eje_junn_3.addFeatures(features_rvd_eje_junn_3);
var lyr_rvd_eje_junn_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rvd_eje_junn_3, 
                style: style_rvd_eje_junn_3,
                popuplayertitle: 'rvd_eje_junín',
                interactive: true,
    title: 'rvd_eje_junín<br />\
    <img src="styles/legend/rvd_eje_junn_3_0.png" /> Afirmado<br />\
    <img src="styles/legend/rvd_eje_junn_3_1.png" /> Pavimento Asfaltico<br />\
    <img src="styles/legend/rvd_eje_junn_3_2.png" /> Pavimento de Concreto<br />\
    <img src="styles/legend/rvd_eje_junn_3_3.png" /> Proyectado<br />\
    <img src="styles/legend/rvd_eje_junn_3_4.png" /> Sin Afirmar<br />\
    <img src="styles/legend/rvd_eje_junn_3_5.png" /> Trocha Carrozable<br />' });
var format_iiee_junn_4 = new ol.format.GeoJSON();
var features_iiee_junn_4 = format_iiee_junn_4.readFeatures(json_iiee_junn_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_iiee_junn_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_iiee_junn_4.addFeatures(features_iiee_junn_4);
var lyr_iiee_junn_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_iiee_junn_4, 
                style: style_iiee_junn_4,
                popuplayertitle: 'iiee_junín',
                interactive: true,
    title: 'iiee_junín<br />\
    <img src="styles/legend/iiee_junn_4_0.png" /> Básica Alternativa - Avanzado<br />\
    <img src="styles/legend/iiee_junn_4_1.png" /> Básica Alternativa - Inicial e Intermedio<br />\
    <img src="styles/legend/iiee_junn_4_2.png" /> Básica Especial - Inicial<br />\
    <img src="styles/legend/iiee_junn_4_3.png" /> Básica Especial - Primaria<br />\
    <img src="styles/legend/iiee_junn_4_4.png" /> Básica Especial - PRITE<br />\
    <img src="styles/legend/iiee_junn_4_5.png" /> Escuela Superior Pedagógica<br />\
    <img src="styles/legend/iiee_junn_4_6.png" /> Inicial - Cuna Jardín<br />\
    <img src="styles/legend/iiee_junn_4_7.png" /> Inicial - Jardín<br />\
    <img src="styles/legend/iiee_junn_4_8.png" /> Inicial No Escolarizado<br />\
    <img src="styles/legend/iiee_junn_4_9.png" /> Instancia de Apoyo<br />\
    <img src="styles/legend/iiee_junn_4_10.png" /> Primaria<br />\
    <img src="styles/legend/iiee_junn_4_11.png" /> Secundaria<br />\
    <img src="styles/legend/iiee_junn_4_12.png" /> Superior Formación Artística<br />\
    <img src="styles/legend/iiee_junn_4_13.png" /> Superior Pedagógica<br />\
    <img src="styles/legend/iiee_junn_4_14.png" /> Superior Tecnológica<br />\
    <img src="styles/legend/iiee_junn_4_15.png" /> Técnico Productiva - CETPRO<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_provincia_junn_1.setVisible(true);lyr_rios_quebradas_junn_2.setVisible(true);lyr_rvd_eje_junn_3.setVisible(true);lyr_iiee_junn_4.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_provincia_junn_1,lyr_rios_quebradas_junn_2,lyr_rvd_eje_junn_3,lyr_iiee_junn_4];
lyr_provincia_junn_1.set('fieldAliases', {'fid': 'fid', 'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'nombre de provincia', 'FIRST_NOMB': 'nombre de departamento', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', 'hiper_texto': 'información de la provincia', 'hiper_imagen': 'ubicación de la provincia', 'hiper_video': 'video informátivo', });
lyr_rios_quebradas_junn_2.set('fieldAliases', {'fid': 'fid', 'Rasgo_Prin': 'Rasgo_Prin', 'Rasgo_Secu': 'Rasgo_Secu', 'Nombre': 'Nombre', 'Longitud': 'Longitud', });
lyr_rvd_eje_junn_3.set('fieldAliases', {'fid': 'fid', 'RODADURA': 'vías', 'COD_DS11': 'nombre de vías', 'COD_DS12': 'COD_DS12', 'TRAY_DS12': 'TRAY_DS12', 'TRAY_DS11': 'TRAY_DS11', 'UBIGEO': 'UBIGEO', 'DEP': 'DEP', 'PROV': 'PROV', 'COD_DEP': 'COD_DEP', 'COD_PROV': 'COD_PROV', 'LONG_KM': 'LONG_KM', 'OBS': 'OBS', 'SENTIDO': 'SENTIDO', 'BASE': 'BASE', 'DATA': 'DATA', 'FECHA_ACTU': 'FECHA_ACTU', 'FUENTE': 'FUENTE', 'COD_RODADU': 'COD_RODADU', 'NOMBDIST': 'NOMBDIST', 'CAPITAL': 'CAPITAL', });
lyr_iiee_junn_4.set('fieldAliases', {'fid': 'fid', 'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre de SS.EE.', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'nivel / mdalidad', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', });
lyr_provincia_junn_1.set('fieldImages', {'fid': 'Hidden', 'COUNT': 'Hidden', 'FIRST_IDPR': 'Hidden', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'TextEdit', 'LAST_DCTO': 'Hidden', 'LAST_LEY': 'Hidden', 'FIRST_FECH': 'Hidden', 'LAST_FECHA': 'Hidden', 'MIN_SHAPE_': 'Hidden', 'ha': 'Hidden', 'hiper_texto': 'TextEdit', 'hiper_imagen': 'TextEdit', 'hiper_video': 'TextEdit', });
lyr_rios_quebradas_junn_2.set('fieldImages', {'fid': 'Hidden', 'Rasgo_Prin': 'TextEdit', 'Rasgo_Secu': 'Hidden', 'Nombre': 'TextEdit', 'Longitud': 'Hidden', });
lyr_rvd_eje_junn_3.set('fieldImages', {'fid': 'Hidden', 'RODADURA': 'TextEdit', 'COD_DS11': 'TextEdit', 'COD_DS12': 'Hidden', 'TRAY_DS12': 'Hidden', 'TRAY_DS11': 'Hidden', 'UBIGEO': 'Hidden', 'DEP': 'Hidden', 'PROV': 'Hidden', 'COD_DEP': 'Hidden', 'COD_PROV': 'Hidden', 'LONG_KM': 'Hidden', 'OBS': 'Hidden', 'SENTIDO': 'Hidden', 'BASE': 'Hidden', 'DATA': 'Hidden', 'FECHA_ACTU': 'Hidden', 'FUENTE': 'Hidden', 'COD_RODADU': 'Hidden', 'NOMBDIST': 'Hidden', 'CAPITAL': 'Hidden', });
lyr_iiee_junn_4.set('fieldImages', {'fid': 'Hidden', 'Código Modular': 'Hidden', 'Anexo': 'Hidden', 'Nombre de SS.EE.': 'Hidden', 'Ubigeo': 'Hidden', 'Departamento': 'Hidden', 'Provincia': 'Hidden', 'Distrito': 'Hidden', 'Código DRE/UGEL': 'Hidden', 'DRE / UGEL': 'Hidden', 'Centro Poblado': 'Hidden', 'Código Centro Poblado': 'Hidden', 'Código Local': 'Hidden', 'Dirección': 'Hidden', 'Nivel / Modalidad': 'TextEdit', 'Gestion / Dependencia': 'Hidden', 'Altitud': 'Hidden', 'Fuente de coordenadas': 'Hidden', });
lyr_provincia_junn_1.set('fieldLabels', {'NOMBPROV': 'inline label - always visible', 'FIRST_NOMB': 'inline label - always visible', 'hiper_texto': 'inline label - always visible', 'hiper_imagen': 'inline label - always visible', 'hiper_video': 'inline label - always visible', });
lyr_rios_quebradas_junn_2.set('fieldLabels', {'Rasgo_Prin': 'inline label - always visible', 'Nombre': 'inline label - always visible', });
lyr_rvd_eje_junn_3.set('fieldLabels', {'RODADURA': 'inline label - always visible', 'COD_DS11': 'inline label - always visible', });
lyr_iiee_junn_4.set('fieldLabels', {'Nivel / Modalidad': 'inline label - always visible', });
lyr_iiee_junn_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});