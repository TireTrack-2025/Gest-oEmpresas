from rest_framework import viewsets, permissions
from .models import (
    Empresa,
    Estoque,
    Veiculo,
    Pneu,
    MovimentacaoPneu,
    Manutencao,
    Inspecao,
)
from .serializers import (
    EmpresaSerializer,
    EstoqueSerializer,
    VeiculoSerializer,
    PneuSerializer,
    MovimentacaoPneuSerializer,
    ManutencaoSerializer,
    InspecaoSerializer,
)

def filter_by_user_company(model_class, user):

    if user.is_superuser:
        return model_class.objects.all()
    
    return model_class.objects.filter(empresa=user)

class EmpresaViewSet(viewsets.ModelViewSet):
    queryset = Empresa.objects.all()  
    serializer_class = EmpresaSerializer
    
    def get_permissions(self):
        if self.action == 'create':
            self.permission_classes = [permissions.AllowAny]
        else:
            self.permission_classes = [permissions.IsAuthenticated]
        return super().get_permissions()

    def get_queryset(self):
        user = self.request.user
        
        if user.is_superuser:
            return Empresa.objects.all()
        
        return Empresa.objects.filter(pk=user.pk) 


class EstoqueViewSet(viewsets.ModelViewSet):
    queryset = Estoque.objects.all()  
    serializer_class = EstoqueSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return filter_by_user_company(Estoque, self.request.user)


class VeiculoViewSet(viewsets.ModelViewSet):
    queryset = Veiculo.objects.all() 
    serializer_class = VeiculoSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return filter_by_user_company(Veiculo, self.request.user)


class PneuViewSet(viewsets.ModelViewSet):
    queryset = Pneu.objects.all()  
    serializer_class = PneuSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return filter_by_user_company(Pneu, self.request.user)


class MovimentacaoPneuViewSet(viewsets.ModelViewSet):
    queryset = MovimentacaoPneu.objects.all()  
    serializer_class = MovimentacaoPneuSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.is_superuser:
            return MovimentacaoPneu.objects.all()
        
        return MovimentacaoPneu.objects.filter(pneu__empresa=user)


class ManutencaoViewSet(viewsets.ModelViewSet):
    queryset = Manutencao.objects.all()   
    serializer_class = ManutencaoSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.is_superuser:
            return Manutencao.objects.all()
            
        return Manutencao.objects.filter(pneu__empresa=user)


class InspecaoViewSet(viewsets.ModelViewSet):
    queryset = Inspecao.objects.all()    
    serializer_class = InspecaoSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.is_superuser:
            return Inspecao.objects.all()
            
        return Inspecao.objects.filter(pneu__empresa=user)
