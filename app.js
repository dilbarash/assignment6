var app = angular.module('registrationApp', []);

app.controller('RegisterController', function($scope) {
    $scope.user = {};

    $scope.submitForm = function() {
        if ($scope.regForm.$valid && $scope.user.password === $scope.user.confirmPassword) {
            
            // Simulate saving data
            console.log("User Data:", $scope.user);

            $scope.successMessage = "Registration successful!";

            // Reset form
            $scope.user = {};
            $scope.regForm.$setPristine();
            $scope.regForm.$setUntouched();
        }
    };
});
