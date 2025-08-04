ngular.module("appProyecto", [])
    .controller("controladorProyecto", function ($scope, $http) {
        $scope.ciudades = [];
        $scope.ciudadSeleccionada = null;
        $scope.desde=new Date();
        $scope.hasta=new Date();
          $scope.desde.setData($scope.hasta.getDate()-30);
        
        $http.get("./Datos/CoordenadasColombia.json")
            .then(function (respuesta) {
                $scope.ciudades = respuesta.data;
            })

            function formatearFecha(fecha){
                const año=fecha.getFullYear();
                const mes=(fecha.getMonth()+1).toString().padStar(2,"0");
                
            }
       
    
        $scope.cunsultarRadicacion = function (ciudadesSeleccionada) {
            if (!ciudadesSeleccionadas){
                return;
            }

        }
 });