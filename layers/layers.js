var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_poly_grendeng_1 = new ol.format.GeoJSON();
var features_poly_grendeng_1 = format_poly_grendeng_1.readFeatures(json_poly_grendeng_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_poly_grendeng_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_poly_grendeng_1.addFeatures(features_poly_grendeng_1);
var lyr_poly_grendeng_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_poly_grendeng_1,
maxResolution:28004.466152261964,
 minResolution:2.8004466152261966,

                style: style_poly_grendeng_1,
                popuplayertitle: 'poly_grendeng',
                interactive: true,
                title: '<img src="styles/legend/poly_grendeng_1.png" /> poly_grendeng'
            });
var format_RW_2 = new ol.format.GeoJSON();
var features_RW_2 = format_RW_2.readFeatures(json_RW_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RW_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RW_2.addFeatures(features_RW_2);
var lyr_RW_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RW_2,
maxResolution:19.603126306583373,
 minResolution:2.8004466152261966,

                style: style_RW_2,
                popuplayertitle: 'RW',
                interactive: true,
    title: 'RW<br />\
    <img src="styles/legend/RW_2_0.png" /> 1<br />\
    <img src="styles/legend/RW_2_1.png" /> 2<br />\
    <img src="styles/legend/RW_2_2.png" /> 3<br />\
    <img src="styles/legend/RW_2_3.png" /> 4<br />\
    <img src="styles/legend/RW_2_4.png" /> 5<br />\
    <img src="styles/legend/RW_2_5.png" /> 6<br />\
    <img src="styles/legend/RW_2_6.png" /> 7<br />\
    <img src="styles/legend/RW_2_7.png" /> 8<br />\
    <img src="styles/legend/RW_2_8.png" /> 9<br />\
    <img src="styles/legend/RW_2_9.png" /> 10<br />\
    <img src="styles/legend/RW_2_10.png" /> <br />' });
var format_poly_karangwangkal_3 = new ol.format.GeoJSON();
var features_poly_karangwangkal_3 = format_poly_karangwangkal_3.readFeatures(json_poly_karangwangkal_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_poly_karangwangkal_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_poly_karangwangkal_3.addFeatures(features_poly_karangwangkal_3);
var lyr_poly_karangwangkal_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_poly_karangwangkal_3,
maxResolution:28004.466152261964,
 minResolution:2.8004466152261966,

                style: style_poly_karangwangkal_3,
                popuplayertitle: 'poly_karangwangkal',
                interactive: true,
                title: '<img src="styles/legend/poly_karangwangkal_3.png" /> poly_karangwangkal'
            });
var format_poly_sumampir_4 = new ol.format.GeoJSON();
var features_poly_sumampir_4 = format_poly_sumampir_4.readFeatures(json_poly_sumampir_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_poly_sumampir_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_poly_sumampir_4.addFeatures(features_poly_sumampir_4);
var lyr_poly_sumampir_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_poly_sumampir_4, 
                style: style_poly_sumampir_4,
                popuplayertitle: 'poly_sumampir',
                interactive: true,
                title: '<img src="styles/legend/poly_sumampir_4.png" /> poly_sumampir'
            });
var format_RT_5 = new ol.format.GeoJSON();
var features_RT_5 = format_RT_5.readFeatures(json_RT_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RT_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RT_5.addFeatures(features_RT_5);
var lyr_RT_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RT_5,
maxResolution:2.8004466152261966,
 minResolution:0.5600893230452393,

                style: style_RT_5,
                popuplayertitle: 'RT',
                interactive: true,
    title: 'RT<br />\
    <img src="styles/legend/RT_5_0.png" /> RT 01 / RW 01<br />\
    <img src="styles/legend/RT_5_1.png" /> RT 01 / RW 03<br />\
    <img src="styles/legend/RT_5_2.png" /> RT 01 / RW 04<br />\
    <img src="styles/legend/RT_5_3.png" /> RT 01 / RW 05<br />\
    <img src="styles/legend/RT_5_4.png" /> RT 01 / RW 06<br />\
    <img src="styles/legend/RT_5_5.png" /> RT 01 / RW 07<br />\
    <img src="styles/legend/RT_5_6.png" /> RT 01 / RW 08<br />\
    <img src="styles/legend/RT_5_7.png" /> RT 02 / RW 01<br />\
    <img src="styles/legend/RT_5_8.png" /> RT 02 / RW 03<br />\
    <img src="styles/legend/RT_5_9.png" /> RT 02 / RW 04<br />\
    <img src="styles/legend/RT_5_10.png" /> RT 02 / RW 05<br />\
    <img src="styles/legend/RT_5_11.png" /> RT 02 / RW 06<br />\
    <img src="styles/legend/RT_5_12.png" /> RT 03 / RW 01<br />\
    <img src="styles/legend/RT_5_13.png" /> RT 03 / RW 03<br />\
    <img src="styles/legend/RT_5_14.png" /> RT 03 / RW 04<br />\
    <img src="styles/legend/RT_5_15.png" /> RT 03 / RW 05<br />\
    <img src="styles/legend/RT_5_16.png" /> RT 03 / RW 06<br />\
    <img src="styles/legend/RT_5_17.png" /> RT 03 / RW 07<br />\
    <img src="styles/legend/RT_5_18.png" /> RT 03 / RW 10<br />\
    <img src="styles/legend/RT_5_19.png" /> RT 04 / RW 03<br />\
    <img src="styles/legend/RT_5_20.png" /> RT 04 / RW 04<br />\
    <img src="styles/legend/RT_5_21.png" /> RT 04 / RW 05<br />\
    <img src="styles/legend/RT_5_22.png" /> RT 04 / RW 06<br />\
    <img src="styles/legend/RT_5_23.png" /> RT 05 / RW 03<br />\
    <img src="styles/legend/RT_5_24.png" /> RT 05 / RW 05<br />\
    <img src="styles/legend/RT_5_25.png" /> RT 05 / RW 09<br />\
    <img src="styles/legend/RT_5_26.png" /> RT 06 / RW 02<br />\
    <img src="styles/legend/RT_5_27.png" /> RT 06 / RW 03<br />\
    <img src="styles/legend/RT_5_28.png" /> RT 06 / RW 05<br />\
    <img src="styles/legend/RT_5_29.png" /> RT 07 / RW 02<br />\
    <img src="styles/legend/RT_5_30.png" /> RT 07 / RW 05<br />\
    <img src="styles/legend/RT_5_31.png" /> RT 08 / RW 02<br />\
    <img src="styles/legend/RT_5_32.png" /> RT 08 / RW 05<br />\
    <img src="styles/legend/RT_5_33.png" /> RT 09 / RW 02<br />\
    <img src="styles/legend/RT_5_34.png" /> RT 10 / RW 02<br />\
    <img src="styles/legend/RT_5_35.png" /> <br />' });
var format_Sawah_6 = new ol.format.GeoJSON();
var features_Sawah_6 = format_Sawah_6.readFeatures(json_Sawah_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sawah_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sawah_6.addFeatures(features_Sawah_6);
var lyr_Sawah_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sawah_6,
maxResolution:14.00223307613098,
 minResolution:0.42006699228392946,

                style: style_Sawah_6,
                popuplayertitle: 'Sawah',
                interactive: true,
                title: '<img src="styles/legend/Sawah_6.png" /> Sawah'
            });
var format_Makam_7 = new ol.format.GeoJSON();
var features_Makam_7 = format_Makam_7.readFeatures(json_Makam_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Makam_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Makam_7.addFeatures(features_Makam_7);
var lyr_Makam_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Makam_7,
maxResolution:14.00223307613098,
 minResolution:0.42006699228392946,

                style: style_Makam_7,
                popuplayertitle: 'Makam',
                interactive: true,
                title: '<img src="styles/legend/Makam_7.png" /> Makam'
            });
var format_JalanKabupaten_8 = new ol.format.GeoJSON();
var features_JalanKabupaten_8 = format_JalanKabupaten_8.readFeatures(json_JalanKabupaten_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanKabupaten_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanKabupaten_8.addFeatures(features_JalanKabupaten_8);
var lyr_JalanKabupaten_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanKabupaten_8,
maxResolution:3.080491276748816,
 minResolution:0.028004466152261962,

                style: style_JalanKabupaten_8,
                popuplayertitle: 'Jalan Kabupaten',
                interactive: true,
                title: '<img src="styles/legend/JalanKabupaten_8.png" /> Jalan Kabupaten'
            });
var format_jalanan_desa_9 = new ol.format.GeoJSON();
var features_jalanan_desa_9 = format_jalanan_desa_9.readFeatures(json_jalanan_desa_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalanan_desa_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalanan_desa_9.addFeatures(features_jalanan_desa_9);
var lyr_jalanan_desa_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalanan_desa_9,
maxResolution:3.080491276748816,
 minResolution:0.7001116538065492,

                style: style_jalanan_desa_9,
                popuplayertitle: 'jalanan_desa',
                interactive: true,
                title: '<img src="styles/legend/jalanan_desa_9.png" /> jalanan_desa'
            });
var format_Pendidikan_10 = new ol.format.GeoJSON();
var features_Pendidikan_10 = format_Pendidikan_10.readFeatures(json_Pendidikan_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pendidikan_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pendidikan_10.addFeatures(features_Pendidikan_10);
var lyr_Pendidikan_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pendidikan_10,
maxResolution:1.4002233076130983,
 
                style: style_Pendidikan_10,
                popuplayertitle: 'Pendidikan',
                interactive: true,
                title: '<img src="styles/legend/Pendidikan_10.png" /> Pendidikan'
            });
var format_TempatIbadah_11 = new ol.format.GeoJSON();
var features_TempatIbadah_11 = format_TempatIbadah_11.readFeatures(json_TempatIbadah_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TempatIbadah_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TempatIbadah_11.addFeatures(features_TempatIbadah_11);
var lyr_TempatIbadah_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TempatIbadah_11,
maxResolution:0.8401339845678589,
 
                style: style_TempatIbadah_11,
                popuplayertitle: 'Tempat Ibadah',
                interactive: true,
                title: '<img src="styles/legend/TempatIbadah_11.png" /> Tempat Ibadah'
            });
var format_Penginapan_12 = new ol.format.GeoJSON();
var features_Penginapan_12 = format_Penginapan_12.readFeatures(json_Penginapan_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Penginapan_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Penginapan_12.addFeatures(features_Penginapan_12);
var lyr_Penginapan_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Penginapan_12,
maxResolution:0.9801563153291686,
 
                style: style_Penginapan_12,
                popuplayertitle: 'Penginapan',
                interactive: true,
                title: '<img src="styles/legend/Penginapan_12.png" /> Penginapan'
            });
var format_Sungai_13 = new ol.format.GeoJSON();
var features_Sungai_13 = format_Sungai_13.readFeatures(json_Sungai_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sungai_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sungai_13.addFeatures(features_Sungai_13);
var lyr_Sungai_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sungai_13,
maxResolution:8.401339845678589,
 minResolution:0.028004466152261962,

                style: style_Sungai_13,
                popuplayertitle: 'Sungai',
                interactive: true,
                title: '<img src="styles/legend/Sungai_13.png" /> Sungai'
            });
var format_Pemerintahan_14 = new ol.format.GeoJSON();
var features_Pemerintahan_14 = format_Pemerintahan_14.readFeatures(json_Pemerintahan_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pemerintahan_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pemerintahan_14.addFeatures(features_Pemerintahan_14);
var lyr_Pemerintahan_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pemerintahan_14,
maxResolution:1.9603126306583372,
 
                style: style_Pemerintahan_14,
                popuplayertitle: 'Pemerintahan',
                interactive: true,
                title: '<img src="styles/legend/Pemerintahan_14.png" /> Pemerintahan'
            });
var format_Shop_15 = new ol.format.GeoJSON();
var features_Shop_15 = format_Shop_15.readFeatures(json_Shop_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Shop_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Shop_15.addFeatures(features_Shop_15);
var lyr_Shop_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Shop_15,
maxResolution:0.9801563153291686,
 minResolution:0.14002233076130982,

                style: style_Shop_15,
                popuplayertitle: 'Shop',
                interactive: true,
                title: '<img src="styles/legend/Shop_15.png" /> Shop'
            });
var format_jln_grendeng_16 = new ol.format.GeoJSON();
var features_jln_grendeng_16 = format_jln_grendeng_16.readFeatures(json_jln_grendeng_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jln_grendeng_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jln_grendeng_16.addFeatures(features_jln_grendeng_16);
var lyr_jln_grendeng_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jln_grendeng_16, 
                style: style_jln_grendeng_16,
                popuplayertitle: 'jln_grendeng',
                interactive: true,
                title: '<img src="styles/legend/jln_grendeng_16.png" /> jln_grendeng'
            });
var format_Kesehatan_17 = new ol.format.GeoJSON();
var features_Kesehatan_17 = format_Kesehatan_17.readFeatures(json_Kesehatan_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kesehatan_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kesehatan_17.addFeatures(features_Kesehatan_17);
var lyr_Kesehatan_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kesehatan_17,
maxResolution:0.8401339845678589,
 
                style: style_Kesehatan_17,
                popuplayertitle: 'Kesehatan',
                interactive: true,
                title: '<img src="styles/legend/Kesehatan_17.png" /> Kesehatan'
            });
var format_batas_wilayah_18 = new ol.format.GeoJSON();
var features_batas_wilayah_18 = format_batas_wilayah_18.readFeatures(json_batas_wilayah_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_batas_wilayah_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_batas_wilayah_18.addFeatures(features_batas_wilayah_18);
var lyr_batas_wilayah_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_batas_wilayah_18,
maxResolution:28004.466152261964,
 minResolution:2.8004466152261966,

                style: style_batas_wilayah_18,
                popuplayertitle: 'batas_wilayah',
                interactive: true,
    title: 'batas_wilayah<br />\
    <img src="styles/legend/batas_wilayah_18_0.png" /> Bancarkembar<br />\
    <img src="styles/legend/batas_wilayah_18_1.png" /> Sumampir<br />\
    <img src="styles/legend/batas_wilayah_18_2.png" /> <br />' });
var format_jln_bancarkembar_19 = new ol.format.GeoJSON();
var features_jln_bancarkembar_19 = format_jln_bancarkembar_19.readFeatures(json_jln_bancarkembar_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jln_bancarkembar_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jln_bancarkembar_19.addFeatures(features_jln_bancarkembar_19);
var lyr_jln_bancarkembar_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jln_bancarkembar_19, 
                style: style_jln_bancarkembar_19,
                popuplayertitle: 'jln_bancarkembar',
                interactive: true,
                title: '<img src="styles/legend/jln_bancarkembar_19.png" /> jln_bancarkembar'
            });
var format_pwt_utara_point_20 = new ol.format.GeoJSON();
var features_pwt_utara_point_20 = format_pwt_utara_point_20.readFeatures(json_pwt_utara_point_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_pwt_utara_point_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_pwt_utara_point_20.addFeatures(features_pwt_utara_point_20);
var lyr_pwt_utara_point_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_pwt_utara_point_20, 
                style: style_pwt_utara_point_20,
                popuplayertitle: 'pwt_utara_point',
                interactive: true,
                title: '<img src="styles/legend/pwt_utara_point_20.png" /> pwt_utara_point'
            });
var format_pwt_utara_line_21 = new ol.format.GeoJSON();
var features_pwt_utara_line_21 = format_pwt_utara_line_21.readFeatures(json_pwt_utara_line_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_pwt_utara_line_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_pwt_utara_line_21.addFeatures(features_pwt_utara_line_21);
var lyr_pwt_utara_line_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_pwt_utara_line_21, 
                style: style_pwt_utara_line_21,
                popuplayertitle: 'pwt_utara_line',
                interactive: true,
                title: '<img src="styles/legend/pwt_utara_line_21.png" /> pwt_utara_line'
            });
var format_FoodDrink_22 = new ol.format.GeoJSON();
var features_FoodDrink_22 = format_FoodDrink_22.readFeatures(json_FoodDrink_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FoodDrink_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FoodDrink_22.addFeatures(features_FoodDrink_22);
var lyr_FoodDrink_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FoodDrink_22,
maxResolution:0.9801563153291686,
 
                style: style_FoodDrink_22,
                popuplayertitle: 'Food & Drink',
                interactive: true,
                title: '<img src="styles/legend/FoodDrink_22.png" /> Food & Drink'
            });
var format_Gang_23 = new ol.format.GeoJSON();
var features_Gang_23 = format_Gang_23.readFeatures(json_Gang_23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Gang_23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Gang_23.addFeatures(features_Gang_23);
var lyr_Gang_23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Gang_23,
maxResolution:1.4002233076130983,
 
                style: style_Gang_23,
                popuplayertitle: 'Gang',
                interactive: true,
                title: '<img src="styles/legend/Gang_23.png" /> Gang'
            });

lyr_GoogleRoad_0.setVisible(true);lyr_poly_grendeng_1.setVisible(true);lyr_RW_2.setVisible(true);lyr_poly_karangwangkal_3.setVisible(true);lyr_poly_sumampir_4.setVisible(true);lyr_RT_5.setVisible(true);lyr_Sawah_6.setVisible(true);lyr_Makam_7.setVisible(true);lyr_JalanKabupaten_8.setVisible(true);lyr_jalanan_desa_9.setVisible(true);lyr_Pendidikan_10.setVisible(true);lyr_TempatIbadah_11.setVisible(true);lyr_Penginapan_12.setVisible(true);lyr_Sungai_13.setVisible(true);lyr_Pemerintahan_14.setVisible(true);lyr_Shop_15.setVisible(true);lyr_jln_grendeng_16.setVisible(true);lyr_Kesehatan_17.setVisible(true);lyr_batas_wilayah_18.setVisible(true);lyr_jln_bancarkembar_19.setVisible(true);lyr_pwt_utara_point_20.setVisible(true);lyr_pwt_utara_line_21.setVisible(true);lyr_FoodDrink_22.setVisible(true);lyr_Gang_23.setVisible(true);
var layersList = [lyr_GoogleRoad_0,lyr_poly_grendeng_1,lyr_RW_2,lyr_poly_karangwangkal_3,lyr_poly_sumampir_4,lyr_RT_5,lyr_Sawah_6,lyr_Makam_7,lyr_JalanKabupaten_8,lyr_jalanan_desa_9,lyr_Pendidikan_10,lyr_TempatIbadah_11,lyr_Penginapan_12,lyr_Sungai_13,lyr_Pemerintahan_14,lyr_Shop_15,lyr_jln_grendeng_16,lyr_Kesehatan_17,lyr_batas_wilayah_18,lyr_jln_bancarkembar_19,lyr_pwt_utara_point_20,lyr_pwt_utara_line_21,lyr_FoodDrink_22,lyr_Gang_23];
lyr_poly_grendeng_1.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'luas': 'luas', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_RW_2.set('fieldAliases', {'id': 'id', });
lyr_poly_karangwangkal_3.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'luas': 'luas', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_poly_sumampir_4.set('fieldAliases', {'osm_id': 'osm_id', 'osm_type': 'osm_type', 'status': 'status', 'addr_stree': 'addr_stree', 'medical_sy': 'medical_sy', 'aeroway': 'aeroway', 'capacity': 'capacity', 'isced_leve': 'isced_leve', 'public_tra': 'public_tra', 'toilets_di': 'toilets_di', 'toilets_ha': 'toilets_ha', 'width': 'width', 'operator_t': 'operator_t', 'amenity': 'amenity', 'opening_ho': 'opening_ho', 'building_m': 'building_m', 'rooms': 'rooms', 'building': 'building', 'railway': 'railway', 'operator': 'operator', 'historic': 'historic', 'health_fac': 'health_fac', 'bridge': 'bridge', 'surface': 'surface', 'shop': 'shop', 'barrier': 'barrier', 'parking': 'parking', 'staff_coun': 'staff_coun', 'tunnel': 'tunnel', 'oneway': 'oneway', 'highway': 'highway', 'religion': 'religion', 'denominati': 'denominati', 'health_f_1': 'health_f_1', 'beds': 'beds', 'tourism': 'tourism', 'leisure': 'leisure', 'layer': 'layer', 'network': 'network', 'health_f_2': 'health_f_2', 'access_roo': 'access_roo', 'name': 'name', 'emergency': 'emergency', 'healthcare': 'healthcare', 'smoothness': 'smoothness', 'staff_co_1': 'staff_co_1', 'roof_mater': 'roof_mater', 'access': 'access', 'addr_house': 'addr_house', });
lyr_RT_5.set('fieldAliases', {'id': 'id', 'RW': 'RW', 'label': 'label', });
lyr_Sawah_6.set('fieldAliases', {'id': 'id', });
lyr_Makam_7.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_JalanKabupaten_8.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_jalanan_desa_9.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Pendidikan_10.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_TempatIbadah_11.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Penginapan_12.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Sungai_13.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Pemerintahan_14.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Shop_15.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_jln_grendeng_16.set('fieldAliases', {'NAMRJL': 'NAMRJL', 'KONRJL': 'KONRJL', 'MATRJL': 'MATRJL', 'FGSRJL': 'FGSRJL', 'UTKRJL': 'UTKRJL', 'TOLRJL': 'TOLRJL', 'WLYRJL': 'WLYRJL', 'AUTRJL': 'AUTRJL', 'KLSRJL': 'KLSRJL', 'SPCRJL': 'SPCRJL', 'JPARJL': 'JPARJL', 'ARHRJL': 'ARHRJL', 'STARJL': 'STARJL', 'KLLRJL': 'KLLRJL', 'MEDRJL': 'MEDRJL', 'LOCRJL': 'LOCRJL', 'JARRJL': 'JARRJL', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_Kesehatan_17.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_batas_wilayah_18.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_jln_bancarkembar_19.set('fieldAliases', {'NAMRJL': 'NAMRJL', 'KONRJL': 'KONRJL', 'MATRJL': 'MATRJL', 'FGSRJL': 'FGSRJL', 'UTKRJL': 'UTKRJL', 'TOLRJL': 'TOLRJL', 'WLYRJL': 'WLYRJL', 'AUTRJL': 'AUTRJL', 'KLSRJL': 'KLSRJL', 'SPCRJL': 'SPCRJL', 'JPARJL': 'JPARJL', 'ARHRJL': 'ARHRJL', 'STARJL': 'STARJL', 'KLLRJL': 'KLLRJL', 'MEDRJL': 'MEDRJL', 'LOCRJL': 'LOCRJL', 'JARRJL': 'JARRJL', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_pwt_utara_point_20.set('fieldAliases', {'osm_id': 'osm_id', 'osm_type': 'osm_type', 'government': 'government', 'name_sw': 'name_sw', 'religion': 'religion', 'shop': 'shop', 'addr_stree': 'addr_stree', 'tower': 'tower', 'access': 'access', 'amenity': 'amenity', 'tunnel': 'tunnel', 'diameter': 'diameter', 'building': 'building', 'operator_t': 'operator_t', 'public_tra': 'public_tra', 'denominati': 'denominati', 'emergency': 'emergency', 'historic': 'historic', 'office': 'office', 'natural': 'natural', 'railway': 'railway', 'staff_coun': 'staff_coun', 'population': 'population', 'healthcare': 'healthcare', 'backup_gen': 'backup_gen', 'communicat': 'communicat', 'capacity': 'capacity', 'covered': 'covered', 'leisure': 'leisure', 'rooms': 'rooms', 'addr_house': 'addr_house', 'staff_co_1': 'staff_co_1', 'name_en': 'name_en', 'surface': 'surface', 'place': 'place', 'bridge': 'bridge', 'communic_1': 'communic_1', 'health_fac': 'health_fac', 'opening_ho': 'opening_ho', 'operator': 'operator', 'water': 'water', 'waterway': 'waterway', 'blockage': 'blockage', 'roof_mater': 'roof_mater', 'pump': 'pump', 'access_roo': 'access_roo', 'admin_leve': 'admin_leve', 'fuel': 'fuel', 'medical_sy': 'medical_sy', 'is_in': 'is_in', 'toilets_di': 'toilets_di', 'status': 'status', 'width': 'width', 'isced_leve': 'isced_leve', 'name_fr': 'name_fr', 'aeroway': 'aeroway', 'power': 'power', 'health_f_1': 'health_f_1', 'layer': 'layer', 'network': 'network', 'health_f_2': 'health_f_2', 'boundary': 'boundary', 'highway': 'highway', 'military': 'military', 'parking': 'parking', 'tourism': 'tourism', 'man_made': 'man_made', 'oneway': 'oneway', 'smoothness': 'smoothness', 'building_m': 'building_m', 'name': 'name', 'addr_postc': 'addr_postc', 'toilets_ha': 'toilets_ha', 'depth': 'depth', 'beds': 'beds', 'barrier': 'barrier', 'landuse': 'landuse', });
lyr_pwt_utara_line_21.set('fieldAliases', {'osm_id': 'osm_id', 'osm_type': 'osm_type', 'name_sw': 'name_sw', 'amenity': 'amenity', 'diameter': 'diameter', 'building': 'building', 'public_tra': 'public_tra', 'railway': 'railway', 'natural': 'natural', 'capacity': 'capacity', 'covered': 'covered', 'name_en': 'name_en', 'surface': 'surface', 'water': 'water', 'bridge': 'bridge', 'operator': 'operator', 'waterway': 'waterway', 'blockage': 'blockage', 'pump': 'pump', 'width': 'width', 'name_fr': 'name_fr', 'aeroway': 'aeroway', 'layer': 'layer', 'parking': 'parking', 'highway': 'highway', 'tunnel': 'tunnel', 'man_made': 'man_made', 'oneway': 'oneway', 'smoothness': 'smoothness', 'name': 'name', 'depth': 'depth', 'barrier': 'barrier', 'landuse': 'landuse', });
lyr_FoodDrink_22.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Gang_23.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_poly_grendeng_1.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'Range', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'luas': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_RW_2.set('fieldImages', {'id': 'TextEdit', });
lyr_poly_karangwangkal_3.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'Range', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'luas': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_poly_sumampir_4.set('fieldImages', {'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'status': 'TextEdit', 'addr_stree': 'TextEdit', 'medical_sy': 'TextEdit', 'aeroway': 'TextEdit', 'capacity': 'TextEdit', 'isced_leve': 'TextEdit', 'public_tra': 'TextEdit', 'toilets_di': 'TextEdit', 'toilets_ha': 'TextEdit', 'width': 'TextEdit', 'operator_t': 'TextEdit', 'amenity': 'TextEdit', 'opening_ho': 'TextEdit', 'building_m': 'TextEdit', 'rooms': 'TextEdit', 'building': 'TextEdit', 'railway': 'TextEdit', 'operator': 'TextEdit', 'historic': 'TextEdit', 'health_fac': 'TextEdit', 'bridge': 'TextEdit', 'surface': 'TextEdit', 'shop': 'TextEdit', 'barrier': 'TextEdit', 'parking': 'TextEdit', 'staff_coun': 'TextEdit', 'tunnel': 'TextEdit', 'oneway': 'TextEdit', 'highway': 'TextEdit', 'religion': 'TextEdit', 'denominati': 'TextEdit', 'health_f_1': 'TextEdit', 'beds': 'TextEdit', 'tourism': 'TextEdit', 'leisure': 'TextEdit', 'layer': 'TextEdit', 'network': 'TextEdit', 'health_f_2': 'TextEdit', 'access_roo': 'TextEdit', 'name': 'TextEdit', 'emergency': 'TextEdit', 'healthcare': 'TextEdit', 'smoothness': 'TextEdit', 'staff_co_1': 'TextEdit', 'roof_mater': 'TextEdit', 'access': 'TextEdit', 'addr_house': 'TextEdit', });
lyr_RT_5.set('fieldImages', {'id': 'TextEdit', 'RW': 'TextEdit', 'label': 'TextEdit', });
lyr_Sawah_6.set('fieldImages', {'id': 'TextEdit', });
lyr_Makam_7.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_JalanKabupaten_8.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_jalanan_desa_9.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_Pendidikan_10.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_TempatIbadah_11.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_Penginapan_12.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_Sungai_13.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_Pemerintahan_14.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_Shop_15.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_jln_grendeng_16.set('fieldImages', {'NAMRJL': '', 'KONRJL': '', 'MATRJL': '', 'FGSRJL': '', 'UTKRJL': '', 'TOLRJL': '', 'WLYRJL': '', 'AUTRJL': '', 'KLSRJL': '', 'SPCRJL': '', 'JPARJL': '', 'ARHRJL': '', 'STARJL': '', 'KLLRJL': '', 'MEDRJL': '', 'LOCRJL': '', 'JARRJL': '', 'FCODE': '', 'REMARK': '', 'SRS_ID': '', 'LCODE': '', 'METADATA': '', 'SHAPE_Leng': '', });
lyr_Kesehatan_17.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_batas_wilayah_18.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_jln_bancarkembar_19.set('fieldImages', {'NAMRJL': '', 'KONRJL': '', 'MATRJL': '', 'FGSRJL': '', 'UTKRJL': '', 'TOLRJL': '', 'WLYRJL': '', 'AUTRJL': '', 'KLSRJL': '', 'SPCRJL': '', 'JPARJL': '', 'ARHRJL': '', 'STARJL': '', 'KLLRJL': '', 'MEDRJL': '', 'LOCRJL': '', 'JARRJL': '', 'FCODE': '', 'REMARK': '', 'SRS_ID': '', 'LCODE': '', 'METADATA': '', 'SHAPE_Leng': '', });
lyr_pwt_utara_point_20.set('fieldImages', {'osm_id': '', 'osm_type': '', 'government': '', 'name_sw': '', 'religion': '', 'shop': '', 'addr_stree': '', 'tower': '', 'access': '', 'amenity': '', 'tunnel': '', 'diameter': '', 'building': '', 'operator_t': '', 'public_tra': '', 'denominati': '', 'emergency': '', 'historic': '', 'office': '', 'natural': '', 'railway': '', 'staff_coun': '', 'population': '', 'healthcare': '', 'backup_gen': '', 'communicat': '', 'capacity': '', 'covered': '', 'leisure': '', 'rooms': '', 'addr_house': '', 'staff_co_1': '', 'name_en': '', 'surface': '', 'place': '', 'bridge': '', 'communic_1': '', 'health_fac': '', 'opening_ho': '', 'operator': '', 'water': '', 'waterway': '', 'blockage': '', 'roof_mater': '', 'pump': '', 'access_roo': '', 'admin_leve': '', 'fuel': '', 'medical_sy': '', 'is_in': '', 'toilets_di': '', 'status': '', 'width': '', 'isced_leve': '', 'name_fr': '', 'aeroway': '', 'power': '', 'health_f_1': '', 'layer': '', 'network': '', 'health_f_2': '', 'boundary': '', 'highway': '', 'military': '', 'parking': '', 'tourism': '', 'man_made': '', 'oneway': '', 'smoothness': '', 'building_m': '', 'name': '', 'addr_postc': '', 'toilets_ha': '', 'depth': '', 'beds': '', 'barrier': '', 'landuse': '', });
lyr_pwt_utara_line_21.set('fieldImages', {'osm_id': '', 'osm_type': '', 'name_sw': '', 'amenity': '', 'diameter': '', 'building': '', 'public_tra': '', 'railway': '', 'natural': '', 'capacity': '', 'covered': '', 'name_en': '', 'surface': '', 'water': '', 'bridge': '', 'operator': '', 'waterway': '', 'blockage': '', 'pump': '', 'width': '', 'name_fr': '', 'aeroway': '', 'layer': '', 'parking': '', 'highway': '', 'tunnel': '', 'man_made': '', 'oneway': '', 'smoothness': '', 'name': '', 'depth': '', 'barrier': '', 'landuse': '', });
lyr_FoodDrink_22.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_Gang_23.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_poly_grendeng_1.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'luas': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_RW_2.set('fieldLabels', {'id': 'no label', });
lyr_poly_karangwangkal_3.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'luas': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_poly_sumampir_4.set('fieldLabels', {'osm_id': 'no label', 'osm_type': 'no label', 'status': 'no label', 'addr_stree': 'no label', 'medical_sy': 'no label', 'aeroway': 'no label', 'capacity': 'no label', 'isced_leve': 'no label', 'public_tra': 'no label', 'toilets_di': 'no label', 'toilets_ha': 'no label', 'width': 'no label', 'operator_t': 'no label', 'amenity': 'no label', 'opening_ho': 'no label', 'building_m': 'no label', 'rooms': 'no label', 'building': 'no label', 'railway': 'no label', 'operator': 'no label', 'historic': 'no label', 'health_fac': 'no label', 'bridge': 'no label', 'surface': 'no label', 'shop': 'no label', 'barrier': 'no label', 'parking': 'no label', 'staff_coun': 'no label', 'tunnel': 'no label', 'oneway': 'no label', 'highway': 'no label', 'religion': 'no label', 'denominati': 'no label', 'health_f_1': 'no label', 'beds': 'no label', 'tourism': 'no label', 'leisure': 'no label', 'layer': 'no label', 'network': 'no label', 'health_f_2': 'no label', 'access_roo': 'no label', 'name': 'no label', 'emergency': 'no label', 'healthcare': 'no label', 'smoothness': 'no label', 'staff_co_1': 'no label', 'roof_mater': 'no label', 'access': 'no label', 'addr_house': 'no label', });
lyr_RT_5.set('fieldLabels', {'id': 'no label', 'RW': 'no label', 'label': 'no label', });
lyr_Sawah_6.set('fieldLabels', {'id': 'no label', });
lyr_Makam_7.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_JalanKabupaten_8.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_jalanan_desa_9.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_Pendidikan_10.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_TempatIbadah_11.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_Penginapan_12.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_Sungai_13.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_Pemerintahan_14.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_Shop_15.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_jln_grendeng_16.set('fieldLabels', {'NAMRJL': 'no label', 'KONRJL': 'no label', 'MATRJL': 'no label', 'FGSRJL': 'no label', 'UTKRJL': 'no label', 'TOLRJL': 'no label', 'WLYRJL': 'no label', 'AUTRJL': 'no label', 'KLSRJL': 'no label', 'SPCRJL': 'no label', 'JPARJL': 'no label', 'ARHRJL': 'no label', 'STARJL': 'no label', 'KLLRJL': 'no label', 'MEDRJL': 'no label', 'LOCRJL': 'no label', 'JARRJL': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'SHAPE_Leng': 'no label', });
lyr_Kesehatan_17.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_batas_wilayah_18.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_jln_bancarkembar_19.set('fieldLabels', {'NAMRJL': 'no label', 'KONRJL': 'no label', 'MATRJL': 'no label', 'FGSRJL': 'no label', 'UTKRJL': 'no label', 'TOLRJL': 'no label', 'WLYRJL': 'no label', 'AUTRJL': 'no label', 'KLSRJL': 'no label', 'SPCRJL': 'no label', 'JPARJL': 'no label', 'ARHRJL': 'no label', 'STARJL': 'no label', 'KLLRJL': 'no label', 'MEDRJL': 'no label', 'LOCRJL': 'no label', 'JARRJL': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'SHAPE_Leng': 'no label', });
lyr_pwt_utara_point_20.set('fieldLabels', {'osm_id': 'no label', 'osm_type': 'no label', 'government': 'no label', 'name_sw': 'no label', 'religion': 'no label', 'shop': 'no label', 'addr_stree': 'no label', 'tower': 'no label', 'access': 'no label', 'amenity': 'no label', 'tunnel': 'no label', 'diameter': 'no label', 'building': 'no label', 'operator_t': 'no label', 'public_tra': 'no label', 'denominati': 'no label', 'emergency': 'no label', 'historic': 'no label', 'office': 'no label', 'natural': 'no label', 'railway': 'no label', 'staff_coun': 'no label', 'population': 'no label', 'healthcare': 'no label', 'backup_gen': 'no label', 'communicat': 'no label', 'capacity': 'no label', 'covered': 'no label', 'leisure': 'no label', 'rooms': 'no label', 'addr_house': 'no label', 'staff_co_1': 'no label', 'name_en': 'no label', 'surface': 'no label', 'place': 'no label', 'bridge': 'no label', 'communic_1': 'no label', 'health_fac': 'no label', 'opening_ho': 'no label', 'operator': 'no label', 'water': 'no label', 'waterway': 'no label', 'blockage': 'no label', 'roof_mater': 'no label', 'pump': 'no label', 'access_roo': 'no label', 'admin_leve': 'no label', 'fuel': 'no label', 'medical_sy': 'no label', 'is_in': 'no label', 'toilets_di': 'no label', 'status': 'no label', 'width': 'no label', 'isced_leve': 'no label', 'name_fr': 'no label', 'aeroway': 'no label', 'power': 'no label', 'health_f_1': 'no label', 'layer': 'no label', 'network': 'no label', 'health_f_2': 'no label', 'boundary': 'no label', 'highway': 'no label', 'military': 'no label', 'parking': 'no label', 'tourism': 'no label', 'man_made': 'no label', 'oneway': 'no label', 'smoothness': 'no label', 'building_m': 'no label', 'name': 'no label', 'addr_postc': 'no label', 'toilets_ha': 'no label', 'depth': 'no label', 'beds': 'no label', 'barrier': 'no label', 'landuse': 'no label', });
lyr_pwt_utara_line_21.set('fieldLabels', {'osm_id': 'no label', 'osm_type': 'no label', 'name_sw': 'no label', 'amenity': 'no label', 'diameter': 'no label', 'building': 'no label', 'public_tra': 'no label', 'railway': 'no label', 'natural': 'no label', 'capacity': 'no label', 'covered': 'no label', 'name_en': 'no label', 'surface': 'no label', 'water': 'no label', 'bridge': 'no label', 'operator': 'no label', 'waterway': 'no label', 'blockage': 'no label', 'pump': 'no label', 'width': 'no label', 'name_fr': 'no label', 'aeroway': 'no label', 'layer': 'no label', 'parking': 'no label', 'highway': 'no label', 'tunnel': 'no label', 'man_made': 'no label', 'oneway': 'no label', 'smoothness': 'no label', 'name': 'no label', 'depth': 'no label', 'barrier': 'no label', 'landuse': 'no label', });
lyr_FoodDrink_22.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_Gang_23.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_Gang_23.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});